const INTERNAL_API_URL = process.env.INTERNAL_API_URL || 'http://api:4000';

/** Server-only fetch helpers for the anonymous public site. Always hits the
 * internal-only Nest API — never reachable from the browser directly. */
async function publicFetch<T>(path: string, revalidateSeconds = 30): Promise<T> {
  const res = await fetch(`${INTERNAL_API_URL}/public${path}`, {
    next: { revalidate: revalidateSeconds },
  });
  if (!res.ok) throw new Error(`Falha ao buscar ${path}: ${res.status}`);
  return res.json();
}

export interface Source {
  id: string;
  title: string;
  publisher: string | null;
  citation: string | null;
  url: string | null;
  publishedAt: string | null;
}

export interface ViolenceType {
  id: string;
  slug: string;
  name: string;
  legalArticle: string | null;
  description: string;
  examples: string[];
  accentColor: string | null;
  source: Source | null;
  updatedAt: string;
}

export interface Right {
  id: string;
  slug: string;
  title: string;
  description: string;
  source: Source | null;
  updatedAt: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  source: Source | null;
}

export interface Hotline {
  id: string;
  name: string;
  number: string;
  detail: string | null;
  availability: string | null;
}

export interface ServiceGuide {
  id: string;
  slug: string;
  title: string;
  body: string;
  source: Source | null;
}

export interface QuizItem {
  id: string;
  situation: string;
  tag: string;
  explanation: string;
}

export interface Organization {
  id: string;
  name: string;
  type: string;
  uf: string;
  city: string;
  address: string | null;
  phone: string | null;
  hours: string | null;
}

export interface NewsCard {
  id: string;
  slug: string;
  title: string;
  summary: string;
  city: string | null;
  publishedAt: string | null;
  coverImageId: string | null;
  coverImageAlt: string | null;
  coverImage: { width: number; height: number } | null;
}

export interface NewsArticle extends NewsCard {
  body: string;
  sourceName: string | null;
  sourceUrl: string | null;
  coverCredit: string | null;
}

export interface ExternalNews {
  id: string;
  title: string;
  link: string;
  sourceName: string | null;
  publishedAt: string;
}

export interface TickerItem {
  id: string;
  title: string;
  href: string;
  external: boolean;
  sourceName: string | null;
  publishedAt: string | null;
}

/** Como `publicFetch`, mas devolve `null` em 404 (para `notFound()` nas páginas). */
async function publicFetchOrNull<T>(path: string, revalidateSeconds = 30): Promise<T | null> {
  const res = await fetch(`${INTERNAL_API_URL}/public${path}`, { next: { revalidate: revalidateSeconds } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Falha ao buscar ${path}: ${res.status}`);
  return res.json();
}

export const publicApi = {
  violenceTypes: () => publicFetch<ViolenceType[]>('/violence-types'),
  rights: () => publicFetch<Right[]>('/rights'),
  faq: () => publicFetch<Faq[]>('/faq'),
  hotlines: () => publicFetch<Hotline[]>('/hotlines'),
  serviceGuides: () => publicFetch<ServiceGuide[]>('/service-guides'),
  quiz: () => publicFetch<QuizItem[]>('/quiz'),
  organizationTypes: () => publicFetch<string[]>('/organization-types'),
  ufs: () => publicFetch<string[]>('/ufs'),
  organizations: (params: { uf?: string; city?: string; type?: string }) => {
    const qs = new URLSearchParams();
    if (params.uf) qs.set('uf', params.uf);
    if (params.city) qs.set('city', params.city);
    if (params.type) qs.set('type', params.type);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return publicFetch<Organization[]>(`/organizations${suffix}`, 10);
  },
  news: (limit = 24) => publicFetch<NewsCard[]>(`/news?limit=${limit}`, 60),
  newsBySlug: (slug: string) => publicFetchOrNull<NewsArticle>(`/news/${encodeURIComponent(slug)}`, 60),
  externalNews: (limit = 30) => publicFetch<ExternalNews[]>(`/news-external?limit=${limit}`, 300),
  newsTicker: () => publicFetch<TickerItem[]>('/news-ticker', 300),
};

/** URL pública (mesmo domínio) de uma imagem enviada pelo painel. */
export const mediaUrl = (id: string) => `/media/${id}`;
