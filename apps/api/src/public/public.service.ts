import { Injectable, NotFoundException } from '@nestjs/common';
import { OrgType } from '@prisma/client';
import { PrismaService } from '../common/prisma/prisma.service';

const NEWS_CARD_SELECT = {
  id: true,
  slug: true,
  title: true,
  summary: true,
  city: true,
  publishedAt: true,
  coverImageId: true,
  coverImageAlt: true,
  coverImage: { select: { width: true, height: true } },
} as const;

/** "Macapá" e "macapa" precisam encontrar o mesmo município. */
function normalizeText(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

const PUBLISHED_ORDERED = { where: { status: 'PUBLISHED' as const }, orderBy: { orderIndex: 'asc' as const } };

@Injectable()
export class PublicService {
  constructor(private readonly prisma: PrismaService) {}

  violenceTypes() {
    return this.prisma.violenceType.findMany({ ...PUBLISHED_ORDERED, include: { source: true } });
  }

  rights() {
    return this.prisma.right.findMany({ ...PUBLISHED_ORDERED, include: { source: true } });
  }

  faq() {
    return this.prisma.faq.findMany({ ...PUBLISHED_ORDERED, include: { source: true } });
  }

  hotlines() {
    return this.prisma.hotline.findMany({ ...PUBLISHED_ORDERED });
  }

  serviceGuides() {
    return this.prisma.serviceGuide.findMany({ ...PUBLISHED_ORDERED, include: { source: true } });
  }

  quiz() {
    return this.prisma.quizItem.findMany({ ...PUBLISHED_ORDERED });
  }

  async organizations(filters: { uf?: string; city?: string; type?: string }) {
    const rows = await this.prisma.organization.findMany({
      where: {
        status: 'PUBLISHED',
        ...(filters.uf ? { uf: filters.uf } : {}),
        ...(filters.type ? { type: filters.type as OrgType } : {}),
      },
      orderBy: { orderIndex: 'asc' },
    });
    const city = normalizeText(filters.city ?? '');
    return city ? rows.filter((r) => normalizeText(r.city).includes(city)) : rows;
  }

  organizationTypes() {
    return Object.values(OrgType);
  }

  /** Lista de notícias publicadas (sem o corpo do texto). */
  news(limit = 24) {
    return this.prisma.newsArticle.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { publishedAt: 'desc' },
      take: Math.min(Math.max(limit, 1), 60),
      select: NEWS_CARD_SELECT,
    });
  }

  async newsBySlug(slug: string) {
    const article = await this.prisma.newsArticle.findFirst({
      where: { slug, status: 'PUBLISHED' },
      select: { ...NEWS_CARD_SELECT, body: true, sourceName: true, sourceUrl: true, coverCredit: true },
    });
    if (!article) throw new NotFoundException('Notícia não encontrada.');
    return article;
  }

  /** Manchetes coletadas automaticamente e aprovadas (visíveis). */
  externalNews(limit = 30) {
    return this.prisma.externalNewsItem.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { publishedAt: 'desc' },
      take: Math.min(Math.max(limit, 1), 60),
      select: { id: true, title: true, link: true, sourceName: true, publishedAt: true },
    });
  }

  /**
   * Itens da tarja "Amapá agora": notícias próprias recentes + manchetes
   * automáticas visíveis dos últimos 30 dias, das mais novas para as mais antigas.
   */
  async newsTicker() {
    const since = new Date(Date.now() - 30 * 86_400_000);
    const [own, external] = await Promise.all([
      this.prisma.newsArticle.findMany({
        where: { status: 'PUBLISHED', publishedAt: { gte: since } },
        orderBy: { publishedAt: 'desc' },
        take: 5,
        select: { id: true, slug: true, title: true, city: true, publishedAt: true },
      }),
      this.prisma.externalNewsItem.findMany({
        where: { status: 'PUBLISHED', publishedAt: { gte: since } },
        orderBy: { publishedAt: 'desc' },
        take: 20,
        select: { id: true, title: true, link: true, sourceName: true, publishedAt: true },
      }),
    ]);

    return [
      ...own.map((n) => ({
        id: n.id,
        title: n.title,
        href: `/noticias/${n.slug}`,
        external: false,
        sourceName: 'RedeProtege',
        publishedAt: n.publishedAt,
      })),
      ...external.map((e) => ({
        id: e.id,
        title: e.title,
        href: e.link,
        external: true,
        sourceName: e.sourceName,
        publishedAt: e.publishedAt,
      })),
    ].sort((a, b) => (b.publishedAt?.getTime() ?? 0) - (a.publishedAt?.getTime() ?? 0));
  }

  async media(id: string) {
    const asset = await this.prisma.mediaAsset.findUnique({ where: { id }, select: { data: true, mimeType: true } });
    if (!asset) throw new NotFoundException('Imagem não encontrada.');
    return asset;
  }

  async ufs() {
    const rows = await this.prisma.organization.findMany({
      where: { status: 'PUBLISHED' },
      distinct: ['uf'],
      select: { uf: true },
      orderBy: { uf: 'asc' },
    });
    return rows.map((r) => r.uf);
  }
}
