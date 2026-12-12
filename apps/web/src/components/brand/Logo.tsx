/**
 * Símbolo RedeProtege: escudo formado por uma rede de pessoas conectadas,
 * com núcleo âmbar. Variantes conforme o artboard "Logotipo" do canvas de
 * identidade visual.
 */

type SymbolVariant = 'default' | 'on-dark' | 'inverse' | 'mono';

const SYMBOL_COLORS: Record<SymbolVariant, { shield: string; net: string; core: string; ring?: string }> = {
  // Sobre fundo claro (uso principal).
  default: { shield: '#6B3FA0', net: '#FFFFFF', core: '#F2B544', ring: '#C9B3E6' },
  // Sobre ameixa.
  'on-dark': { shield: '#8E63C7', net: '#FFFFFF', core: '#F2B544' },
  // Escudo branco sobre violeta (ícone do app / favicon).
  inverse: { shield: '#FFFFFF', net: '#6B3FA0', core: '#F2B544' },
  // Monocromática (impressão, carimbo).
  mono: { shield: '#2E1A47', net: '#FFFFFF', core: '#FFFFFF' },
};

export function BrandSymbol({
  size = 32,
  variant = 'default',
  title,
}: {
  size?: number;
  variant?: SymbolVariant;
  title?: string;
}) {
  const c = SYMBOL_COLORS[variant];
  const a11y = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true as const };
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" {...a11y}>
      <path d="M32 4 L55 12 V30 C55 45.5 45.5 55.5 32 60 C18.5 55.5 9 45.5 9 30 V12 Z" fill={c.shield} />
      {c.ring && size >= 48 && (
        <path d="M32 17 L20 40 L44 40 Z" fill="none" stroke={c.ring} strokeWidth="1.6" strokeLinejoin="round" />
      )}
      <path d="M32 32 L32 17 M32 32 L20 40 M32 32 L44 40" stroke={c.net} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="32" cy="17" r="4.2" fill={c.net} />
      <circle cx="20" cy="40" r="4.2" fill={c.net} />
      <circle cx="44" cy="40" r="4.2" fill={c.net} />
      <circle cx="32" cy="32" r="5.6" fill={c.core} />
    </svg>
  );
}

export function Wordmark({ size = 22 }: { size?: number }) {
  return (
    <span className="rp-wordmark" style={{ fontSize: size }}>
      <span className="rp-wordmark-a">Rede</span>
      <span className="rp-wordmark-b">Protege</span>
    </span>
  );
}

/** Símbolo + nome. Use `onDark` sobre fundos ameixa. */
export function Logo({ size = 22, onDark = false }: { size?: number; onDark?: boolean }) {
  return (
    <span className={`rp-logo${onDark ? ' rp-logo--on-dark' : ''}`}>
      <BrandSymbol size={Math.round(size * 1.55)} variant={onDark ? 'on-dark' : 'default'} />
      <Wordmark size={size} />
    </span>
  );
}
