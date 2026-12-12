/**
 * Ícones da identidade RedeProtege (artboard "Ícones"): traço de 1,75 px em
 * grade de 24 px. Herdam a cor via `currentColor` — use em violeta sobre
 * lavanda/branco ou em ameixa sobre âmbar.
 */
import type { ReactNode } from 'react';

const PATHS = {
  fisica: (
    <>
      <circle cx="10" cy="6" r="3" />
      <path d="M4 21v-1a6 6 0 0 1 12 0v1" />
      <path d="M18.5 8.5l2-1.5M19 12h2.5M18.5 15.5l2 1.5" />
    </>
  ),
  psicologica: (
    <>
      <path d="M12 3a7 7 0 0 0-7 7c0 2.2 1 3.8 2 5v6h7v-3h2a2 2 0 0 0 2-2v-2l2-1-2-3.5A7 7 0 0 0 12 3z" />
      <path d="M8.5 10c.8-1.3 2.2-1.3 3 0s2.2 1.3 3 0" />
    </>
  ),
  sexual: (
    <>
      <path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z" />
      <path d="M12 8v5" />
      <path d="M12 16.5v.01" />
    </>
  ),
  patrimonial: (
    <>
      <path d="M19 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6" />
      <path d="M17 13.5h.01" />
    </>
  ),
  moral: (
    <>
      <path d="M4 5h16v11H9l-5 4z" />
      <path d="M8 9h8M8 12h5" />
    </>
  ),
  telefone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  rede: (
    <>
      <circle cx="12" cy="5" r="2" />
      <circle cx="5" cy="18" r="2" />
      <circle cx="19" cy="18" r="2" />
      <circle cx="12" cy="13" r="2" />
      <path d="M12 7v4M10.4 14.2l-3.8 2.6M13.6 14.2l3.8 2.6M7 18h10" />
    </>
  ),
  delegacia: <path d="M3 21h18M5 21V11M19 21V11M3 11l9-7 9 7M9.5 21v-6h5v6" />,
  medidaProtetiva: (
    <>
      <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h5" />
      <path d="M14 3v5h5" />
      <path d="M14 3l5 5v2" />
      <path d="M17 13l4 1.5v2.5c0 2.2-1.7 3.6-4 4.5-2.3-.9-4-2.3-4-4.5v-2.5z" />
    </>
  ),
  juridico: (
    <>
      <path d="M12 3v18M7 21h10M5 7h14" />
      <path d="M5 7l-3 6a3 3 0 0 0 6 0z" />
      <path d="M19 7l-3 6a3 3 0 0 0 6 0z" />
    </>
  ),
  saude: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  acolhimento: (
    <>
      <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
      <path d="M12 17.5s-3-1.8-3-3.8a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2-3 3.8-3 3.8z" />
    </>
  ),
  direitos: (
    <>
      <path d="M2 5.5A1.5 1.5 0 0 1 3.5 4H9a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5h-6A1.5 1.5 0 0 1 2 16z" />
      <path d="M22 5.5A1.5 1.5 0 0 0 20.5 4H15a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5h6a1.5 1.5 0 0 0 1.5-1.5z" />
    </>
  ),
  // Complementares, no mesmo traço.
  pergunta: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6" />
      <path d="M12 17v.01" />
    </>
  ),
  sair: (
    <>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="m16 17 5-5-5-5" />
      <path d="M21 12H9" />
    </>
  ),
  seta: <path d="M5 12h14M13 6l6 6-6 6" />,
  externo: (
    <>
      <path d="M14 4h6v6" />
      <path d="M20 4l-9 9" />
      <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </>
  ),
  pausa: <path d="M9 5v14M15 5v14" />,
  play: <path d="M8 5l11 7-11 7z" />,
  fechar: <path d="M6 6l12 12M18 6L6 18" />,
  jornal: (
    <>
      <path d="M4 5h13v14a1 1 0 0 0 1 1H6a2 2 0 0 1-2-2z" />
      <path d="M17 9h3v10a1 1 0 0 1-2 0" />
      <path d="M8 9h5M8 13h5M8 17h3" />
    </>
  ),
  cadeado: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2.5" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <path d="M12 14.5v2.5" />
    </>
  ),
  mais: <path d="M12 5v14M5 12h14" />,
  menos: <path d="M5 12h14" />,
  pino: (
    <>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  relogio: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 24, label }: { name: IconName; size?: number; label?: string }) {
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true as const };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...a11y}
    >
      {PATHS[name]}
    </svg>
  );
}

function normalize(text: string) {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

/** Ícone para um tipo de violência do art. 7º, a partir do nome cadastrado. */
export function violenceIconFor(name: string): IconName {
  const n = normalize(name);
  if (n.includes('fisic')) return 'fisica';
  if (n.includes('psicol')) return 'psicologica';
  if (n.includes('sexual')) return 'sexual';
  if (n.includes('patrimon')) return 'patrimonial';
  if (n.includes('moral')) return 'moral';
  return 'rede';
}

/** Ícone para um tipo de organização da rede de atendimento. */
export function organizationIconFor(type: string): IconName {
  switch (type) {
    case 'DELEGACIA':
    case 'DEAM':
      return 'delegacia';
    case 'DEFENSORIA_PUBLICA':
    case 'MINISTERIO_PUBLICO':
      return 'juridico';
    case 'CENTRO_REFERENCIA':
    case 'CASA_MULHER_BRASILEIRA':
      return 'acolhimento';
    default:
      return 'rede';
  }
}
