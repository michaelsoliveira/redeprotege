import { publicApi, type ExternalNews, type NewsCard as NewsCardData } from '@/lib/api/publicApi';
import { formatDate } from '@/lib/format';
import { Icon } from '@/components/brand/icons';
import { NewsCard } from '@/components/public/NewsCard';
import { PageHead } from '@/components/public/PageHead';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/primitives';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Notícias · RedeProtege',
  description: 'Notícias sobre violência contra a mulher no Amapá, direitos e a rede de proteção.',
};

async function safe<T>(promise: Promise<T[]>): Promise<T[]> {
  try {
    return await promise;
  } catch {
    return [];
  }
}

export default async function NoticiasPage() {
  const [news, press] = await Promise.all([safe<NewsCardData>(publicApi.news(24)), safe<ExternalNews>(publicApi.externalNews(30))]);
  const [featured, ...rest] = news;

  return (
    <main>
      <PageHead eyebrow="Notícias" title="Informação sobre a rede de proteção no Amapá">
        Notícias publicadas pela equipe da RedeProtege e manchetes da imprensa sobre violência contra a mulher em todo
        o estado.
      </PageHead>

      <div className="rp-container rp-page-body">
        <div className="rp-notice" role="note" style={{ marginBottom: 32 }}>
          <Icon name="telefone" size={20} />
          <span>
            Algumas notícias tratam de violência e podem ser difíceis de ler. Se precisar conversar, o{' '}
            <strong>Ligue 180</strong> atende 24 horas, de graça. Em perigo imediato, ligue <strong>190</strong>.
          </span>
        </div>

        {featured ? (
          <>
            <Reveal style={{ marginBottom: 20 }}>
              <NewsCard news={featured} featured />
            </Reveal>
            {rest.length > 0 && (
              <Stagger className="rp-news-grid">
                {rest.map((n) => (
                  <StaggerItem key={n.id} hover>
                    <NewsCard news={n} />
                  </StaggerItem>
                ))}
              </Stagger>
            )}
          </>
        ) : (
          <div className="rp-card rp-card--outline" style={{ alignItems: 'center', textAlign: 'center', padding: 40 }}>
            <span className="rp-icon-tile rp-icon-tile--lavanda"><Icon name="jornal" size={28} /></span>
            <p className="rp-card-title">Nenhuma notícia publicada ainda.</p>
          </div>
        )}

        {press.length > 0 && (
          <section style={{ marginTop: 64 }} aria-labelledby="na-imprensa">
            <Reveal className="rp-section-head">
              <span className="rp-eyebrow">Amapá na imprensa</span>
              <h2 id="na-imprensa" className="rp-h2">Manchetes recentes</h2>
              <p className="rp-lead" style={{ fontSize: 16 }}>
                Coletadas automaticamente de veículos de imprensa e revisadas pela equipe. Os links abrem o site do
                veículo, em nova aba; a RedeProtege não é responsável pelo conteúdo externo.
              </p>
            </Reveal>
            <ul className="rp-press-list">
              {press.map((p) => (
                <li key={p.id} className="rp-press-item">
                  <a href={p.link} target="_blank" rel="noopener noreferrer nofollow" className="rp-press-link">
                    <span className="rp-press-title">
                      {p.title}
                      <span className="rp-sr-only"> (abre em nova aba)</span>
                    </span>
                    <span className="rp-press-meta">
                      {[p.sourceName, formatDate(p.publishedAt)].filter(Boolean).join(' · ')}
                    </span>
                    <span className="rp-press-icon" aria-hidden="true"><Icon name="externo" size={20} /></span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
