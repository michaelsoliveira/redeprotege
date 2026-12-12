'use client';

import { LazyMotion, MotionConfig, domMax } from 'motion/react';
import type { ReactNode } from 'react';
import { EASE_OUT } from './tokens';

/**
 * Provider único de animações. `LazyMotion` + componentes `m` mantêm o bundle
 * enxuto (só as features usadas), e `reducedMotion="user"` desliga transforms
 * e animações de layout para quem pede menos movimento no sistema operacional.
 *
 * Nunca envolva `/tempo` (disfarce da saída rápida) com este provider.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.45, ease: EASE_OUT }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
