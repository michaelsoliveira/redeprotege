import { publicApi } from '@/lib/api/publicApi';
import { ORG_TYPE_LABELS } from '@/lib/orgTypeLabels';
import { Icon, organizationIconFor } from '@/components/brand/icons';
import { AjudaIllustration } from '@/components/brand/Illustrations';
import { PageHead } from '@/components/public/PageHead';
import { Stagger, StaggerItem } from '@/components/motion/primitives';
import { AjudaFilters } from './AjudaFilters';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Onde buscar ajuda · RedeProtege' };

export default async function AjudaPage({
  searchParams,
}: {
  searchParams: Promise<{ uf?: string; city?: string; type?: string }>;
}) {
  const params = await searchParams;
  const uf = params.uf || 'AP';
  const city = params.city || '';
  const type = params.type || '';

  const [ufs, organizationTypes, results] = await Promise.all([
    publicApi.ufs(),
    publicApi.organizationTypes(),
    publicApi.organizations({ uf, city, type }),
  ]);

  const resultCount = results.length === 1 ? '1 serviço encontrado' : `${results.length} serviços encontrados`;

  return (
    <main>
      <PageHead eyebrow="Onde procurar ajuda" title="Rede de atendimento" art={<AjudaIllustration />}>
        Busque os serviços disponíveis na sua cidade. Nada é enviado além dos filtros escolhidos, e nenhum dado
        pessoal é pedido.
      </PageHead>

      <div className="rp-container rp-page-body">
        <div className="rp-search-layout">
          <AjudaFilters ufs={ufs.length ? ufs : ['AP', 'PA', 'AM', 'MA']} types={organizationTypes} typeLabels={ORG_TYPE_LABELS} currentUf={uf} currentCity={city} currentType={type} />

          <div style={{ minWidth: 0 }}>
            <p role="status" style={{ margin: 0, font: '700 15px/1.4 var(--font-sans)', color: 'var(--muted-foreground)' }}>{resultCount}</p>
            {/* `key` com os filtros: a lista remonta e reanima a cada nova busca. */}
            <Stagger key={`${uf}|${city}|${type}`} onMount stagger={0.05} style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 14 }}>
              {results.map((org) => (
                <StaggerItem key={org.id} layout>
                  <article className="rp-card" style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', gap: 18 }}>
                    <span className="rp-icon-tile"><Icon name={organizationIconFor(org.type)} size={28} /></span>
                    <div style={{ minWidth: 0, flex: '1 1 260px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <span className="ci-badge ci-badge--soft" style={{ alignSelf: 'flex-start' }}>{ORG_TYPE_LABELS[org.type] || org.type}</span>
                      <h2 className="rp-card-title" style={{ marginTop: 4 }}>{org.name}</h2>
                      {org.address && (
                        <p className="rp-card-text" style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                          <span style={{ color: 'var(--primary)', marginTop: 1 }}><Icon name="pino" size={18} /></span>
                          {org.address}
                        </p>
                      )}
                      {org.hours && (
                        <p className="rp-card-text" style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                          <span style={{ color: 'var(--primary)', marginTop: 1 }}><Icon name="relogio" size={18} /></span>
                          {org.hours}
                        </p>
                      )}
                    </div>
                    {org.phone && (
                      // Um botão por número: "(96) 1111-1111 / (96) 2222-2222" são duas ligações.
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {org.phone.split(/[/;,]/).map((p) => p.trim()).filter(Boolean).map((phone) => (
                          <a
                            key={phone}
                            href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                            className="ci-btn ci-btn--outline"
                            style={{ fontVariantNumeric: 'tabular-nums', background: '#fff' }}
                          >
                            <Icon name="telefone" size={18} />
                            {phone}
                          </a>
                        ))}
                      </div>
                    )}
                  </article>
                </StaggerItem>
              ))}
              {results.length === 0 && (
                <StaggerItem>
                  <div className="rp-card rp-card--outline" style={{ alignItems: 'center', textAlign: 'center', padding: 32 }}>
                    <p className="rp-card-title">Nenhum serviço encontrado com esses filtros.</p>
                    <p className="rp-card-text">
                      Você pode ligar 180 a qualquer hora para saber quais serviços atendem sua cidade.
                    </p>
                  </div>
                </StaggerItem>
              )}
            </Stagger>
          </div>
        </div>
      </div>
    </main>
  );
}
