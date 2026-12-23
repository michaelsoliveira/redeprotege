import Link from 'next/link';
import { publicApi } from '@/lib/api/publicApi';
import { Icon, violenceIconFor } from '@/components/brand/icons';
import { PageHead } from '@/components/public/PageHead';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/primitives';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Entenda a violência · RedeProtege' };

export default async function EntendaPage() {
  const violenceTypes = await publicApi.violenceTypes();

  return (
    <main>
      <PageHead eyebrow="Entenda a violência · art. 7º" title="Formas de violência previstas na Lei Maria da Penha">
        O artigo 7º da Lei nº 11.340/2006 descreve as formas de violência doméstica e familiar contra a mulher. Os
        exemplos abaixo são explicativos e não substituem orientação jurídica individual.
      </PageHead>

      <div className="rp-container rp-page-body">
        <Stagger className="rp-grid rp-grid--3">
          {violenceTypes.map((t) => (
            <StaggerItem key={t.id}>
              <article className="rp-card rp-card--fill">
                <span className="rp-icon-tile"><Icon name={violenceIconFor(t.name)} size={30} /></span>
                <h2 className="rp-card-title" style={{ fontSize: 20 }}>{t.name}</h2>
                <p className="rp-card-text">{t.description}</p>
                <ul className="rp-list">
                  {t.examples.map((ex, i) => (
                    <li key={i}>{ex}</li>
                  ))}
                </ul>
                {t.source && (
                  <div className="rp-source" style={{ marginTop: 'auto' }}>
                    Fonte: {t.source.title}
                    {t.legalArticle ? `, ${t.legalArticle}` : ''} · Atualizado em{' '}
                    {new Date(t.updatedAt).toLocaleDateString('pt-BR')}
                  </div>
                )}
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="rp-callout" style={{ marginTop: 32 }}>
          <div>
            <h2 className="rp-h2">Não sabe se o que você vive é violência?</h2>
            <p>
              O módulo de situações apresenta casos comuns e explica a qual forma de violência eles podem se
              relacionar, sem fazer diagnóstico jurídico.
            </p>
          </div>
          <Link href="/quiz" className="ci-btn ci-btn--accent ci-btn--lg">Abrir &ldquo;Isso é violência?&rdquo;</Link>
        </Reveal>
      </div>
    </main>
  );
}
