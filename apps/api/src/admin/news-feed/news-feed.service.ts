import { Injectable, Logger, OnApplicationBootstrap, OnModuleDestroy } from '@nestjs/common';
import { ContentStatus } from '@prisma/client';
import { createHash } from 'node:crypto';
import { XMLParser } from 'fast-xml-parser';
import { PrismaService } from '../../common/prisma/prisma.service';
import { AMAPA_TERMS, THEME_TERMS, newsFeedConfig, normalize } from './news-feed.config';

const MAX_AGE_DAYS = 45;
const RETENTION_DAYS = 120;
const FETCH_TIMEOUT_MS = 15_000;

interface ParsedItem {
  guid: string;
  title: string;
  link: string;
  sourceName: string | null;
  publishedAt: Date;
  matchedTerms: string[];
}

export interface RefreshResult {
  startedAt: string;
  feeds: number;
  /** Itens lidos em todos os feeds. */
  fetched: number;
  /** Itens pertinentes, já sem duplicatas entre feeds. */
  relevant: number;
  created: number;
  errors: string[];
}

/**
 * Coleta manchetes de feeds RSS para a tarja "Amapá agora". Roda dentro da
 * própria API (setInterval), sem fila nem dependência extra: a carga é de
 * poucas requisições a cada meia hora. Só guarda manchete, link, veículo e
 * data — nenhum texto integral ou imagem de terceiros.
 */
@Injectable()
export class NewsFeedService implements OnApplicationBootstrap, OnModuleDestroy {
  private readonly logger = new Logger('NewsFeed');
  private readonly parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_', textNodeName: '#text' });
  private timers: NodeJS.Timeout[] = [];
  private running: Promise<RefreshResult> | null = null;
  private lastResult: RefreshResult | null = null;

  constructor(private readonly prisma: PrismaService) {}

  onApplicationBootstrap() {
    const config = newsFeedConfig();
    if (!config.enabled) {
      this.logger.log('Coleta desativada (NEWS_FEED_ENABLED=false).');
      return;
    }
    // Primeira coleta logo após o boot, sem atrasar a subida da API.
    const first = setTimeout(() => void this.refresh(), 15_000);
    const every = setInterval(() => void this.refresh(), config.intervalMinutes * 60_000);
    first.unref();
    every.unref();
    this.timers = [first, every];
  }

  onModuleDestroy() {
    this.timers.forEach((t) => clearTimeout(t));
  }

  status() {
    const { enabled, intervalMinutes, autoPublish, feeds } = newsFeedConfig();
    return { enabled, intervalMinutes, autoPublish, feeds: feeds.length, lastResult: this.lastResult };
  }

  list() {
    return this.prisma.externalNewsItem.findMany({ orderBy: { publishedAt: 'desc' }, take: 300 });
  }

  setStatus(id: string, status: ContentStatus) {
    return this.prisma.externalNewsItem.update({ where: { id }, data: { status } });
  }

  remove(id: string) {
    return this.prisma.externalNewsItem.delete({ where: { id } });
  }

  /** Executa uma coleta. Chamadas concorrentes reaproveitam a coleta em andamento. */
  refresh(): Promise<RefreshResult> {
    if (!this.running) {
      this.running = this.collect().finally(() => {
        this.running = null;
      });
    }
    return this.running;
  }

  private async collect(): Promise<RefreshResult> {
    const config = newsFeedConfig();
    const result: RefreshResult = {
      startedAt: new Date().toISOString(),
      feeds: config.feeds.length,
      fetched: 0,
      relevant: 0,
      created: 0,
      errors: [],
    };

    const byGuid = new Map<string, ParsedItem>();
    for (const url of config.feeds) {
      try {
        const { total, items } = await this.fetchFeed(url);
        result.fetched += total;
        for (const item of items) byGuid.set(item.guid, item);
      } catch (err) {
        const host = new URL(url).host;
        result.errors.push(`${host}: ${err instanceof Error ? err.message : String(err)}`);
      }
    }

    const relevant = [...byGuid.values()];
    result.relevant = relevant.length;
    if (relevant.length) {
      const { count } = await this.prisma.externalNewsItem.createMany({
        data: relevant.map((i) => ({
          ...i,
          status: config.autoPublish ? ContentStatus.PUBLISHED : ContentStatus.DRAFT,
        })),
        skipDuplicates: true,
      });
      result.created = count;
    }

    await this.prisma.externalNewsItem.deleteMany({
      where: { publishedAt: { lt: new Date(Date.now() - RETENTION_DAYS * 86_400_000) } },
    });

    this.lastResult = result;
    this.logger.log(
      `Coleta: ${result.fetched} itens lidos, ${result.relevant} relevantes, ${result.created} novos` +
        (result.errors.length ? `, ${result.errors.length} feed(s) com erro` : ''),
    );
    return result;
  }

  /** `total`: itens lidos no feed; `items`: só os pertinentes (tema + Amapá + recentes). */
  private async fetchFeed(url: string): Promise<{ total: number; items: ParsedItem[] }> {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      headers: { 'User-Agent': 'RedeProtege/1.0 (+agregador de manchetes)', Accept: 'application/rss+xml, application/xml, text/xml' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const doc = this.parser.parse(xml);
    const raw = doc?.rss?.channel?.item ?? [];
    const items: unknown[] = Array.isArray(raw) ? raw : [raw];

    const minDate = Date.now() - MAX_AGE_DAYS * 86_400_000;
    const parsed: ParsedItem[] = [];
    for (const it of items) {
      const item = this.toItem(it);
      if (!item || item.publishedAt.getTime() < minDate) continue;
      parsed.push(item);
    }
    return { total: items.length, items: parsed };
  }

  private toItem(raw: unknown): ParsedItem | null {
    if (!raw || typeof raw !== 'object') return null;
    const r = raw as Record<string, unknown>;
    const text = (v: unknown): string =>
      typeof v === 'string' ? v : v && typeof v === 'object' && '#text' in v ? String((v as Record<string, unknown>)['#text']) : '';

    const link = text(r.link).trim();
    if (!/^https?:\/\//i.test(link)) return null;

    const sourceName = text(r.source).trim() || null;
    let title = decodeEntities(text(r.title)).replace(/\s+/g, ' ').trim();
    // Google News anexa " - Veículo" ao fim da manchete.
    if (sourceName && title.endsWith(` - ${sourceName}`)) title = title.slice(0, -(sourceName.length + 3)).trim();
    if (!title) return null;

    const haystack = normalize(title);
    const matchedTerms = THEME_TERMS.filter(([, re]) => re.test(haystack)).map(([label]) => label);
    if (!matchedTerms.length) return null;
    if (!AMAPA_TERMS.test(haystack) && !AMAPA_TERMS.test(normalize(sourceName ?? ''))) return null;

    const date = new Date(text(r.pubDate));
    const publishedAt = Number.isNaN(date.getTime()) ? new Date() : date;
    const guid = createHash('sha256').update(text(r.guid) || link).digest('hex');

    return { guid, title: title.slice(0, 300), link, sourceName: sourceName?.slice(0, 120) ?? null, publishedAt, matchedTerms };
  }
}

function decodeEntities(s: string): string {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}
