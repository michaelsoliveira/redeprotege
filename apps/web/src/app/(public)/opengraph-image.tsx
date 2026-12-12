import { ImageResponse } from 'next/og';

// Capa de compartilhamento (artboard "Capa 1200×630" da identidade visual).
// Fica no grupo (public) para nunca ser associada à página disfarce /tempo.
export const alt = 'RedeProtege — Informação e orientação para viver sem violência';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const SHIELD = 'M32 4 L55 12 V30 C55 45.5 45.5 55.5 32 60 C18.5 55.5 9 45.5 9 30 V12 Z';
const NET = 'M32 32 L32 17 M32 32 L20 40 M32 32 L44 40';

function Symbol({ size, shield, net }: { size: number; shield: string; net: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <path d={SHIELD} fill={shield} />
      <path d={NET} stroke={net} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="32" cy="17" r="4.2" fill={net} />
      <circle cx="20" cy="40" r="4.2" fill={net} />
      <circle cx="44" cy="40" r="4.2" fill={net} />
      <circle cx="32" cy="32" r="5.6" fill="#F2B544" />
    </svg>
  );
}

export default function OpengraphImage() {
  const nodes: [number, number, string][] = [
    [530, 300, '#F2B544'],
    [425, 482, '#FFFFFF'],
    [215, 482, '#E4D6F5'],
    [110, 300, '#F2B544'],
    [215, 118, '#FFFFFF'],
    [425, 118, '#E4D6F5'],
  ];

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#F5F0FA', color: '#2E1A47' }}>
        <div style={{ width: 700, padding: '64px 0 64px 72px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Symbol size={52} shield="#6B3FA0" net="#FFFFFF" />
            <div style={{ display: 'flex', fontSize: 36, letterSpacing: '-0.03em' }}>
              <span style={{ fontWeight: 500 }}>Rede</span>
              <span style={{ fontWeight: 800, color: '#6B3FA0' }}>Protege</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.04, letterSpacing: '-0.03em' }}>
              Informação e orientação para viver sem violência
            </div>
            <div style={{ fontSize: 22, lineHeight: 1.45, color: '#4A3A5E' }}>
              Direitos, formas de violência e a rede de atendimento, conforme a Lei Maria da Penha.
            </div>
          </div>
          <div style={{ display: 'flex', alignSelf: 'flex-start', alignItems: 'center', gap: 12, padding: '14px 22px', borderRadius: 999, background: '#2E1A47', color: '#FFFFFF', fontSize: 19 }}>
            <span style={{ fontWeight: 800 }}>Ligue 180</span>
            <span>· gratuito, 24h</span>
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#6B3FA0', borderRadius: '300px 0 0 300px', margin: '40px 0' }}>
          <svg width="440" height="440" viewBox="0 0 640 600">
            <circle cx="320" cy="300" r="210" fill="none" stroke="#E4D6F5" strokeOpacity="0.25" strokeWidth="2.5" />
            <path d="M530 300 L425 482 L215 482 L110 300 L215 118 L425 118 Z" fill="none" stroke="#E4D6F5" strokeOpacity="0.55" strokeWidth="2.5" strokeDasharray="7 9" />
            <path d="M320 300 L530 300 M320 300 L425 482 M320 300 L215 482 M320 300 L110 300 M320 300 L215 118 M320 300 L425 118" stroke="#E4D6F5" strokeOpacity="0.4" strokeWidth="2.5" />
            <g transform="translate(240 215) scale(2.5)">
              <path d={SHIELD} fill="#FFFFFF" />
              <path d={NET} stroke="#6B3FA0" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="32" cy="17" r="4" fill="#6B3FA0" />
              <circle cx="20" cy="40" r="4" fill="#6B3FA0" />
              <circle cx="44" cy="40" r="4" fill="#6B3FA0" />
              <circle cx="32" cy="32" r="5.4" fill="#F2B544" />
            </g>
            {nodes.map(([x, y, c]) => (
              <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
                <circle r="42" fill="#5A3389" />
                <circle cy="-12" r="11" fill={c} />
                <path d="M-19 22 a19 19 0 0 1 38 0 Z" fill={c} />
              </g>
            ))}
          </svg>
        </div>
      </div>
    ),
    size,
  );
}
