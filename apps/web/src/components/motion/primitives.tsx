'use client';

import { m, animate, useInView } from 'motion/react';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { EASE_OUT, SPRING_SOFT, fadeUp, staggerContainer } from './tokens';

/*
 * Primitivos usados por Server Components (as páginas recebem `children`
 * prontos, que são serializáveis). Regra do projeto: conteúdo crítico de
 * segurança — telefones de emergência, saída rápida — NÃO usa estes wrappers,
 * para continuar visível mesmo se o JavaScript falhar.
 */

type BaseProps = { children: ReactNode; className?: string; style?: CSSProperties };

/**
 * Failsafe de visibilidade: o Motion renderiza no servidor o estado inicial
 * (`opacity: 0`). Se a hidratação falhar (ex.: script bloqueado pela CSP), o
 * conteúdo ficaria invisível. Até hidratar, os elementos levam
 * `data-rp-failsafe`; em `brand.css` uma animação CSS os torna visíveis após
 * 2s. Depois de hidratado o atributo sai e o Motion assume normalmente.
 */
function useFailsafe() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated ? {} : { 'data-rp-failsafe': '' };
}

export { useFailsafe };

/** Entra com fade + subida quando chega à viewport (uma vez). */
export function Reveal({ children, className, style, delay = 0 }: BaseProps & { delay?: number }) {
  const failsafe = useFailsafe();
  return (
    <m.div
      {...failsafe}
      className={className}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={fadeUp}
      transition={{ delay }}
    >
      {children}
    </m.div>
  );
}

/** Container que escalona a entrada dos `StaggerItem` filhos. */
export function Stagger({
  children,
  className,
  style,
  stagger = 0.07,
  delay = 0,
  onMount = false,
}: BaseProps & { stagger?: number; delay?: number; onMount?: boolean }) {
  const trigger = onMount ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } };
  return (
    <m.div className={className} style={style} initial="hidden" variants={staggerContainer(stagger, delay)} {...trigger}>
      {children}
    </m.div>
  );
}

/**
 * Item de um `Stagger`. `hover` adiciona elevação suave (cards clicáveis);
 * `layout` anima reposicionamento quando a lista muda (ex.: filtros).
 */
export function StaggerItem({
  children,
  className,
  style,
  hover = false,
  layout = false,
}: BaseProps & { hover?: boolean; layout?: boolean }) {
  const failsafe = useFailsafe();
  return (
    <m.div
      {...failsafe}
      className={className}
      style={{ display: 'flex', flexDirection: 'column', ...style }}
      variants={fadeUp}
      layout={layout ? 'position' : undefined}
      whileHover={hover ? { y: -6, transition: SPRING_SOFT } : undefined}
      whileTap={hover ? { scale: 0.98 } : undefined}
    >
      {children}
    </m.div>
  );
}

/** Transição de entrada entre páginas (usado em `template.tsx`). */
export function PageTransition({ children }: { children: ReactNode }) {
  const failsafe = useFailsafe();
  return (
    <m.div {...failsafe} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE_OUT }}>
      {children}
    </m.div>
  );
}

/** Ilustração que surge com leve escala e depois flutua devagar. */
export function FloatIn({ children, className, style }: BaseProps) {
  const failsafe = useFailsafe();
  return (
    <m.div
      {...failsafe}
      className={className}
      style={style}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.15 }}
    >
      <m.div
        style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      >
        {children}
      </m.div>
    </m.div>
  );
}

/**
 * Número que conta até o valor quando entra na viewport. O HTML do servidor já
 * traz o valor final (funciona sem JS); valores não numéricos são exibidos como estão.
 */
export function CountUp({ value }: { value: string | number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const target = typeof value === 'number' ? value : Number.NaN;
  const [display, setDisplay] = useState<string>(String(value));

  useEffect(() => {
    if (!inView || !Number.isFinite(target)) return;
    const controls = animate(0, target, {
      duration: 0.9,
      ease: EASE_OUT,
      onUpdate: (v) => setDisplay(Math.round(v).toLocaleString('pt-BR')),
    });
    return () => controls.stop();
  }, [inView, target]);

  return <span ref={ref}>{display}</span>;
}
