'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, m } from 'motion/react';
import { EASE_OUT, SPRING_SOFT } from '@/components/motion/tokens';
import type { QuizItem } from '@/lib/api/publicApi';

type Answer = 'yes' | 'no' | 'idk';

const ANSWER_LABEL: Record<Answer, string> = {
  yes: 'pode ser violência',
  no: 'não é violência',
  idk: 'não sei',
};

/**
 * All state lives in this client component only. Answers are never sent to
 * the server — there is no endpoint that would accept them.
 */
export function QuizClient({ items }: { items: QuizItem[] }) {
  const [answers, setAnswers] = useState<Record<string, Answer>>({});

  const answeredCount = Object.keys(answers).length;
  const pct = items.length ? Math.round((answeredCount / items.length) * 100) : 0;

  function answer(id: string, value: Answer) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  }

  function reset(id: string) {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div
          role="progressbar"
          aria-label="Situações respondidas"
          aria-valuemin={0}
          aria-valuemax={items.length}
          aria-valuenow={answeredCount}
          style={{ flex: 1, height: 10, borderRadius: 999, background: 'var(--rp-lavanda)', overflow: 'hidden' }}
        >
          <m.div
            style={{ height: '100%', borderRadius: 999, background: 'var(--primary)' }}
            initial={false}
            animate={{ width: `${pct}%` }}
            transition={SPRING_SOFT}
          />
        </div>
        <span style={{ font: '700 15px/1 var(--font-sans)', fontVariantNumeric: 'tabular-nums', color: 'var(--muted-foreground)', display: 'inline-flex', gap: 4 }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <m.span
              key={answeredCount}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {answeredCount}
            </m.span>
          </AnimatePresence>
          de {items.length}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 24 }}>
        {items.map((q) => {
          const a = answers[q.id];
          return (
            <m.article key={q.id} layout="position" className="rp-card" style={{ padding: 28 }}>
              <p style={{ font: '800 1.375rem/1.3 var(--font-display)', letterSpacing: 'var(--tracking-snug)', margin: 0 }}>
                &ldquo;{q.situation}&rdquo;
              </p>

              <AnimatePresence mode="wait" initial={false}>
              {!a && (
                <m.div
                  key="ask"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}
                >
                  <button type="button" className="ci-btn ci-btn--primary" onClick={() => answer(q.id, 'yes')}>Pode ser violência</button>
                  <button type="button" className="ci-btn ci-btn--outline" onClick={() => answer(q.id, 'no')}>Não é violência</button>
                  <button type="button" className="ci-btn ci-btn--ghost" onClick={() => answer(q.id, 'idk')}>Não sei</button>
                </m.div>
              )}

              {a && (
                <m.div
                  key="answer"
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                  style={{ padding: 20, borderRadius: 'var(--radius-lg)', background: '#FFFFFF', transformOrigin: 'top center' }}
                >
                  <m.span
                    className="ci-badge ci-badge--soft"
                    style={{ display: 'inline-flex' }}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 18, delay: 0.12 }}
                  >
                    {q.tag}
                  </m.span>
                  <p className="rp-text" style={{ margin: '12px 0 0' }}>{q.explanation}</p>
                  <p className="ds-caption" style={{ margin: '10px 0 0' }}>
                    Sua resposta: {ANSWER_LABEL[a]} · Esta orientação é informativa e não constitui avaliação
                    jurídica do seu caso.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
                    <Link href="/ajuda" className="ci-btn ci-btn--primary ci-btn--sm">Onde buscar orientação</Link>
                    <button type="button" className="ci-btn ci-btn--outline ci-btn--sm" onClick={() => reset(q.id)}>Responder novamente</button>
                  </div>
                </m.div>
              )}
              </AnimatePresence>
            </m.article>
          );
        })}
      </div>
    </>
  );
}
