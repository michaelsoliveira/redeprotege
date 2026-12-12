import type { Metadata, Viewport } from 'next';

// Deliberately outside the (public) route group: this page must never render
// the RedeProtege header, emergency bar, or footer — it exists to look like
// an unrelated weather site when the quick-exit button is used.
//
// Também não usa nenhum token da marca (fontes Bricolage/Atkinson, paleta
// ameixa/violeta): tudo aqui é literal e neutro, para que mudanças na
// identidade visual nunca vazem para o disfarce.
export const metadata: Metadata = {
  title: 'Previsão do tempo',
  description: 'Previsão do tempo para os próximos dias.',
};

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
};

const FONT = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
const BORDER = '#E5E7EB';
const MUTED = '#6B7280';
const TEXT = '#111827';

const FORECAST = [
  { day: 'Seg', temp: '30°' },
  { day: 'Ter', temp: '32°' },
  { day: 'Qua', temp: '29°' },
  { day: 'Qui', temp: '31°' },
];

export default function TempoPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#fff', color: TEXT, fontFamily: FONT, display: 'flex', flexDirection: 'column' }}>
      <div style={{ borderBottom: `1px solid ${BORDER}`, padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 15, fontWeight: 600 }}>Previsão do tempo</span>
        <span style={{ fontSize: 13, color: MUTED }}>Macapá, AP</span>
      </div>
      <div style={{ flex: 1, display: 'grid', placeItems: 'center', padding: '56px 24px' }}>
        <div style={{ maxWidth: 520, width: '100%', textAlign: 'center' }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>31°</div>
          <div style={{ fontSize: 15, lineHeight: 1.5, color: MUTED, marginTop: 8 }}>
            Parcialmente nublado · Umidade 78% · Vento 12 km/h
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0,1fr))', gap: 12, marginTop: 32 }}>
            {FORECAST.map((f) => (
              <div key={f.day} style={{ border: `1px solid ${BORDER}`, borderRadius: 10, padding: '14px 8px' }}>
                <div style={{ fontSize: 12, fontWeight: 500, color: MUTED }}>{f.day}</div>
                <div style={{ fontSize: 18, fontWeight: 600, marginTop: 6, fontVariantNumeric: 'tabular-nums' }}>{f.temp}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
