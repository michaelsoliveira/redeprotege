'use client';

import { m } from 'motion/react';
import { EASE_OUT, SPRING_POP } from './tokens';
import { useFailsafe } from './primitives';

const NODES: { x: number; y: number; color: string }[] = [
  { x: 530, y: 300, color: '#F2B544' },
  { x: 425, y: 482, color: '#C9B3E6' },
  { x: 215, y: 482, color: '#FFFFFF' },
  { x: 110, y: 300, color: '#F2B544' },
  { x: 215, y: 118, color: '#C9B3E6' },
  { x: 425, y: 118, color: '#FFFFFF' },
];

/**
 * Versão animada da ilustração do Banner: as conexões são "desenhadas" a
 * partir do escudo, as pessoas surgem em sequência e depois flutuam devagar.
 * Transformações animadas ficam sempre num <g> interno, nunca no <g> que
 * carrega o `transform="translate(...)"` do SVG.
 */
export function AnimatedNetwork() {
  const failsafe = useFailsafe();
  const pathFailsafe = failsafe['data-rp-failsafe'] === '' ? { 'data-rp-failsafe-path': '' } : {};

  return (
    <svg viewBox="0 0 640 600" role="img" aria-label="Ilustração: pessoas conectadas em rede em torno de um escudo">
      <m.g {...failsafe} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.2 }}>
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
      </m.g>

      {NODES.map((n, i) => (
        <m.path
          key={`spoke-${i}`}
          {...pathFailsafe}
          d={`M320 300 L${n.x} ${n.y}`}
          stroke="#C9B3E6"
          strokeOpacity="0.35"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.35 + i * 0.06 }}
        />
      ))}

      <g transform="translate(320 300)">
        <m.g {...failsafe} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...SPRING_POP, delay: 0.1 }}>
          <g transform="translate(-80 -85) scale(2.5)">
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
            <m.circle
              cx="32"
              cy="32"
              r="5.4"
              fill="#F2B544"
              animate={{ r: [5.4, 6.4, 5.4] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
            />
          </g>
        </m.g>
      </g>

      {NODES.map((n, i) => (
        <g key={`node-${i}`} transform={`translate(${n.x} ${n.y})`}>
          <m.g
            {...failsafe}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...SPRING_POP, delay: 0.75 + i * 0.08 }}
          >
            <m.g
              animate={{ y: [0, i % 2 ? 5 : -5, 0] }}
              transition={{ duration: 5 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay: 1.6 + i * 0.2 }}
            >
              <circle r="40" fill="#43285F" />
              <circle cy="-12" r="11" fill={n.color} />
              <path d="M-19 22 a19 19 0 0 1 38 0 Z" fill={n.color} />
            </m.g>
          </m.g>
        </g>
      ))}
    </svg>
  );
}
