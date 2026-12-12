/**
 * Configuração do coletor de notícias da tarja. Tudo por variável de ambiente:
 *
 *   NEWS_FEED_ENABLED=true|false        liga/desliga a coleta (padrão: true)
 *   NEWS_FEED_INTERVAL_MINUTES=30       intervalo entre coletas (mín. 5)
 *   NEWS_FEED_AUTO_PUBLISH=true|false   itens novos já entram visíveis (padrão: true);
 *                                       com false, aguardam aprovação no painel
 *   NEWS_FEED_URLS=url1,url2            feeds RSS próprios (substituem os padrões)
 */

// Buscas do Google News (RSS público) restritas ao tema e ao Amapá.
const GOOGLE_NEWS_QUERIES = [
  '"violência contra a mulher" Amapá',
  '"violência doméstica" Amapá',
  'feminicídio Amapá',
  '"Maria da Penha" Amapá',
  '"medida protetiva" Amapá',
];

const googleNewsUrl = (q: string) =>
  `https://news.google.com/rss/search?q=${encodeURIComponent(`${q} when:30d`)}&hl=pt-BR&gl=BR&ceid=BR:pt-419`;

export const DEFAULT_FEEDS = GOOGLE_NEWS_QUERIES.map(googleNewsUrl);

export function newsFeedConfig() {
  const custom = (process.env.NEWS_FEED_URLS ?? '')
    .split(/[\n,]/)
    .map((u) => u.trim())
    .filter((u) => /^https?:\/\//.test(u));
  return {
    enabled: process.env.NEWS_FEED_ENABLED !== 'false',
    intervalMinutes: Math.max(5, Number(process.env.NEWS_FEED_INTERVAL_MINUTES ?? 30) || 30),
    autoPublish: process.env.NEWS_FEED_AUTO_PUBLISH !== 'false',
    feeds: custom.length ? custom : DEFAULT_FEEDS,
  };
}

/** Termos do tema — ao menos um precisa aparecer na manchete. */
export const THEME_TERMS: [string, RegExp][] = [
  ['violência contra a mulher', /violencia contra (a )?mulher/],
  ['violência doméstica', /violencia domestica/],
  ['violência de gênero', /violencia de genero/],
  ['feminicídio', /feminic/],
  ['Maria da Penha', /maria da penha/],
  ['medida protetiva', /medidas? protetivas?/],
  ['estupro', /estupr/],
  ['agressão', /agred|agress/],
  ['assédio', /assedi|importunacao sexual/],
  ['companheira', /(ex-?)?companheira|ex-?mulher|ex-?namorada|esposa/],
  ['lesão corporal', /lesao corporal/],
];

/** Municípios do Amapá — a manchete ou o veículo precisa citar o estado ou um deles. */
export const AMAPA_TERMS =
  /\b(amapa|amapaense|macapa|santana|laranjal do jari|oiapoque|mazagao|porto grande|tartarugalzinho|vitoria do jari|pedra branca do amapari|serra do navio|calcoene|ferreira gomes|cutias|itaubal|pracuuba|\bap\b)/;

export function normalize(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}
