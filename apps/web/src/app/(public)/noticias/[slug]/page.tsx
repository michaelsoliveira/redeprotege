import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { mediaUrl, publicApi } from '@/lib/api/publicApi';
import { formatDate } from '@/lib/format';
import { Icon } from '@/components/brand/icons';
import { FloatIn, Stagger, StaggerItem } from '@/components/motion/primitives';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await publicApi.newsBySlug(slug).catch(() => null);
  if (!article) return { title: 'Notícia · RedeProtege' };
  return { title: `${article.title} · RedeProtege`, description: article.summary };
}

/** Texto puro (nunca HTML): parágrafos separados por linha em branco. */
function paragraphs(body: string) {
  return body
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export default async function NoticiaPage({ params }: Props) {
  const { slug } = await params;
  const article = await publicApi.newsBySlug(slug);
  if (!article) notFound();

  return (
    <main className="rp-container rp-page-body" style={{ paddingTop: 40 }}>
      <article className="rp-article">
        <Link href="/noticias" className="ci-link ci-link--sm" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ display: 'inline-flex', transform: 'scaleX(-1)' }}><Icon name="seta" size={16} /></span>
          Todas as notícias
        </Link>

        <Stagger onMount stagger={0.08} style={{ display: 'flex', flexDirection: 'column', gap: 14, margin: '24px 0 28px' }}>
          <StaggerItem>
            <span className="rp-news-meta">
              {article.city && <span>{article.city}</span>}
              {article.publishedAt && <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>}
            </span>
          </StaggerItem>
          <StaggerItem><h1 className="rp-h1">{article.title}</h1></StaggerItem>
          <StaggerItem><p className="rp-lead">{article.summary}</p></StaggerItem>
        </Stagger>

        {article.coverImageId && (
          <FloatIn>
            <figure className="rp-article-cover">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={mediaUrl(article.coverImageId)}
                alt={article.coverImageAlt ?? ''}
                width={article.coverImage?.width}
                height={article.coverImage?.height}
              />
              {article.coverCredit && <figcaption>{article.coverCredit}</figcaption>}
            </figure>
          </FloatIn>
        )}

        <div className="rp-article-body" style={{ marginTop: 32 }}>
          {paragraphs(article.body).map((p, i) => (
            <p key={i}>
              {p.split('\n').map((line, j, lines) => (
                <span key={j}>
                  {line}
                  {j < lines.length - 1 && <br />}
                </span>
              ))}
            </p>
          ))}
        </div>

        {article.sourceUrl && /^https?:\/\//i.test(article.sourceUrl) && (
          <p className="rp-source" style={{ marginTop: 32 }}>
            Fonte:{' '}
            <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer nofollow">
              {article.sourceName || new URL(article.sourceUrl).host}
              <span className="rp-sr-only"> (abre em nova aba)</span>
            </a>
          </p>
        )}

        <div className="rp-callout" style={{ marginTop: 40 }}>
          <div>
            <h2 className="rp-h2">Precisa de ajuda?</h2>
            <p>O Ligue 180 atende 24 horas, de graça, e indica os serviços da rede na sua cidade.</p>
          </div>
          <Link href="/ajuda" className="ci-btn ci-btn--accent ci-btn--lg">Encontre a rede de apoio</Link>
        </div>
      </article>
    </main>
  );
}
