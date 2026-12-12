import Link from 'next/link';
import { mediaUrl, type NewsCard as NewsCardData } from '@/lib/api/publicApi';
import { formatDate } from '@/lib/format';
import { Icon } from '@/components/brand/icons';

/** Card de notícia. `featured` ocupa a largura toda com imagem ao lado. */
export function NewsCard({ news, featured = false }: { news: NewsCardData; featured?: boolean }) {
  return (
    <Link href={`/noticias/${news.slug}`} className={`rp-news-card${featured ? ' rp-news-card--featured' : ''}`}>
      <div className="rp-news-cover">
        {news.coverImageId ? (
          // <img> simples: a imagem já vem otimizada (WebP, ≤1600 px) do upload.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={mediaUrl(news.coverImageId)}
            alt={news.coverImageAlt ?? ''}
            width={news.coverImage?.width}
            height={news.coverImage?.height}
            loading={featured ? 'eager' : 'lazy'}
            decoding="async"
          />
        ) : (
          <span className="rp-news-cover-empty" aria-hidden="true">
            <Icon name="jornal" size={44} />
          </span>
        )}
      </div>
      <div className="rp-news-body">
        <span className="rp-news-meta">
          {news.city && <span>{news.city}</span>}
          {news.publishedAt && <time dateTime={news.publishedAt}>{formatDate(news.publishedAt)}</time>}
        </span>
        <span className="rp-news-title">{news.title}</span>
        <span className="rp-news-summary">{news.summary}</span>
        <span className="rp-card-more">
          Ler notícia <Icon name="seta" size={18} />
        </span>
      </div>
    </Link>
  );
}
