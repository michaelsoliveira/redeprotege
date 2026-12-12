import { publicApi } from '@/lib/api/publicApi';
import { Icon } from '@/components/brand/icons';
import { DireitosIllustration } from '@/components/brand/Illustrations';
import { PageHead } from '@/components/public/PageHead';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/primitives';
import { FaqAccordion } from './FaqAccordion';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Seus direitos · RedeProtege' };

export default async function DireitosPage() {
  const [rights, faq] = await Promise.all([publicApi.rights(), publicApi.faq()]);

  return (
    <main>
      <PageHead eyebrow="Conheça seus direitos" title="Lei Maria da Penha e medidas protetivas" art={<DireitosIllustration />}>
        A Lei nº 11.340/2006 cria mecanismos para coibir a violência doméstica e familiar contra a mulher e prevê
        medidas de proteção de urgência. O conteúdo abaixo é informativo.
      </PageHead>

      <div className="rp-container rp-page-body">
        <Stagger className="rp-grid rp-grid--2" style={{ alignItems: 'start' }}>
          {rights.map((r) => (
            <StaggerItem key={r.id}>
              <article className="rp-card">
                <span className="rp-icon-tile"><Icon name="medidaProtetiva" size={30} /></span>
                <h2 className="rp-card-title" style={{ fontSize: 20 }}>{r.title}</h2>
                <p className="rp-card-text">{r.description}</p>
                {r.source && (
                  <div className="rp-source">
                    Fonte: {r.source.title} · Atualizado em {new Date(r.updatedAt).toLocaleDateString('pt-BR')}
                  </div>
                )}
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal>
          <h2 className="rp-h2" style={{ margin: '56px 0 20px' }}>Perguntas frequentes</h2>
          <FaqAccordion items={faq} />
        </Reveal>
      </div>
    </main>
  );
}
