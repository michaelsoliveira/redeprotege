import type { Transition, Variants } from 'motion/react';

/** Curva padrão: saída suave, sem "quique" — combina com o tom acolhedor da marca. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const SPRING_SOFT: Transition = { type: 'spring', stiffness: 260, damping: 26 };
export const SPRING_POP: Transition = { type: 'spring', stiffness: 420, damping: 22 };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};

export const staggerContainer = (stagger = 0.07, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});
