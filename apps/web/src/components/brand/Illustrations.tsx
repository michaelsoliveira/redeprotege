/**
 * Ilustrações da identidade RedeProtege (artboards "Banner do site" e
 * "Ilustrações de seção"). SVG inline: sem requisições extras e compatível
 * com a CSP `img-src 'self'`.
 */

function Shield({ shield, net, core }: { shield: string; net: string; core: string }) {
  return (
    <>
      <path d="M32 4 L55 12 V30 C55 45.5 45.5 55.5 32 60 C18.5 55.5 9 45.5 9 30 V12 Z" fill={shield} />
      <path d="M32 32 L32 17 M32 32 L20 40 M32 32 L44 40" stroke={net} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="32" cy="17" r="4" fill={net} />
      <circle cx="20" cy="40" r="4" fill={net} />
      <circle cx="44" cy="40" r="4" fill={net} />
      <circle cx="32" cy="32" r="5.4" fill={core} />
    </>
  );
}

const NODES: [number, number][] = [
  [530, 300],
  [425, 482],
  [215, 482],
  [110, 300],
  [215, 118],
  [425, 118],
];

/** Pessoas conectadas em rede em torno do escudo — para fundo ameixa. */
export function NetworkIllustration() {
  const people = ['#F2B544', '#C9B3E6', '#FFFFFF', '#F2B544', '#C9B3E6', '#FFFFFF'];
  return (
    <svg viewBox="0 0 640 600" role="img" aria-label="Ilustração: pessoas conectadas em rede em torno de um escudo">
      <circle cx="320" cy="300" r="120" fill="none" stroke="#C9B3E6" strokeOpacity="0.18" strokeWidth="2" />
      <circle cx="320" cy="300" r="210" fill="none" stroke="#C9B3E6" strokeOpacity="0.14" strokeWidth="2" />
      <path
        d="M530 300 L425 482 L215 482 L110 300 L215 118 L425 118 Z"
        fill="none"
        stroke="#C9B3E6"
        strokeOpacity="0.45"
        strokeWidth="2"
        strokeDasharray="6 8"
      />
      <path
        d="M320 300 L530 300 M320 300 L425 482 M320 300 L215 482 M320 300 L110 300 M320 300 L215 118 M320 300 L425 118"
        stroke="#C9B3E6"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
      <g transform="translate(240 215) scale(2.5)">
        <path
          d="M32 4 L55 12 V30 C55 45.5 45.5 55.5 32 60 C18.5 55.5 9 45.5 9 30 V12 Z"
          fill="#6B3FA0"
          stroke="#8E63C7"
          strokeWidth="1.2"
        />
        <path d="M32 32 L32 17 M32 32 L20 40 M32 32 L44 40" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="32" cy="17" r="4" fill="#FFFFFF" />
        <circle cx="20" cy="40" r="4" fill="#FFFFFF" />
        <circle cx="44" cy="40" r="4" fill="#FFFFFF" />
        <circle cx="32" cy="32" r="5.4" fill="#F2B544" />
      </g>
      {NODES.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="40" fill="#43285F" />
          <circle cy="-12" r="11" fill={people[i]} />
          <path d="M-19 22 a19 19 0 0 1 38 0 Z" fill={people[i]} />
        </g>
      ))}
    </svg>
  );
}

/** "Você não está sozinha" — página inicial e acolhimento. */
export function AcolhimentoIllustration() {
  return (
    <svg viewBox="0 0 320 280" role="img" aria-label="Três pessoas lado a lado, unidas por um laço, com um coração acima">
      <circle cx="160" cy="150" r="118" fill="#E4D6F5" />
      <path d="M96 138 Q160 84 224 138" fill="none" stroke="#F2B544" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 9" />
      <g transform="translate(96 140)">
        <circle r="18" fill="#8E63C7" />
        <path d="M-34 90 V60 A34 34 0 0 1 34 60 V90 Z" fill="#8E63C7" />
      </g>
      <g transform="translate(224 140)">
        <circle r="18" fill="#C9B3E6" />
        <path d="M-34 90 V60 A34 34 0 0 1 34 60 V90 Z" fill="#C9B3E6" />
      </g>
      <g transform="translate(160 126) scale(1.15)">
        <circle r="18" fill="#6B3FA0" />
        <path d="M-34 94 V60 A34 34 0 0 1 34 60 V94 Z" fill="#6B3FA0" />
      </g>
      <g transform="translate(160 62) scale(1.7)">
        <path d="M0 12 C -14 2 -20 -6 -14 -13 C -9 -18 -2 -16 0 -10 C 2 -16 9 -18 14 -13 C 20 -6 14 2 0 12 Z" fill="#F2B544" />
      </g>
      <rect x="30" y="230" width="260" height="4" rx="2" fill="#2E1A47" fillOpacity="0.12" />
    </svg>
  );
}

/** "Conheça seus direitos" — lei e medidas protetivas. */
export function DireitosIllustration() {
  return (
    <svg viewBox="0 0 320 280" role="img" aria-label="Livro aberto com um escudo de proteção acima">
      <circle cx="160" cy="150" r="118" fill="#E4D6F5" />
      <path d="M56 232 Q108 212 160 232 V130 Q108 110 56 130 Z" fill="#FFFFFF" stroke="#2E1A47" strokeWidth="3" strokeLinejoin="round" />
      <path d="M264 232 Q212 212 160 232 V130 Q212 110 264 130 Z" fill="#FFFFFF" stroke="#2E1A47" strokeWidth="3" strokeLinejoin="round" />
      <path d="M74 152 Q108 142 142 152 M74 172 Q108 162 142 172 M74 192 Q100 184 124 190" fill="none" stroke="#C9B3E6" strokeWidth="3" strokeLinecap="round" />
      <path d="M178 152 Q212 142 246 152 M178 172 Q212 162 246 172 M178 192 Q204 184 228 190" fill="none" stroke="#C9B3E6" strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(122 24) scale(1.2)">
        <Shield shield="#6B3FA0" net="#FFFFFF" core="#F2B544" />
      </g>
      <path d="M92 70 v14 M85 77 h14 M236 84 v12 M230 90 h12" stroke="#F2B544" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** "Peça ajuda" — contatos de emergência e rede de atendimento. */
export function AjudaIllustration() {
  return (
    <svg viewBox="0 0 320 280" role="img" aria-label="Celular mostrando o número 180, com ondas de sinal">
      <circle cx="160" cy="150" r="118" fill="#E4D6F5" />
      <path d="M226 98 A34 34 0 0 1 226 152 M244 82 A56 56 0 0 1 244 168" fill="none" stroke="#F2B544" strokeWidth="4" strokeLinecap="round" />
      <path d="M94 98 A34 34 0 0 0 94 152 M76 82 A56 56 0 0 0 76 168" fill="none" stroke="#8E63C7" strokeWidth="4" strokeLinecap="round" />
      <rect x="114" y="44" width="92" height="178" rx="18" fill="#2E1A47" />
      <rect x="123" y="62" width="74" height="132" rx="8" fill="#FFFFFF" />
      <circle cx="160" cy="208" r="5" fill="#8E63C7" />
      <text x="160" y="138" textAnchor="middle" fontWeight="800" fontSize="32" fill="#6B3FA0" style={{ fontFamily: 'var(--font-display)' }}>
        180
      </text>
      <rect x="138" y="152" width="44" height="18" rx="9" fill="#F2B544" />
      <rect x="30" y="236" width="260" height="4" rx="2" fill="#2E1A47" fillOpacity="0.12" />
    </svg>
  );
}
