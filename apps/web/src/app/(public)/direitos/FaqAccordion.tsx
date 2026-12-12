'use client';

import { useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import type { Faq } from '@/lib/api/publicApi';
import { Icon } from '@/components/brand/icons';
import { EASE_OUT, SPRING_SOFT } from '@/components/motion/tokens';

export function FaqAccordion({ items }: { items: Faq[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="rp-faq">
      {items.map((f) => {
        const open = openId === f.id;
        const panelId = `faq-${f.id}`;
        return (
          <m.div key={f.id} className="rp-faq-item" animate={{ backgroundColor: open ? '#EDE4F7' : '#F5F0FA' }}>
            <button
              type="button"
              className="rp-faq-btn"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenId(open ? null : f.id)}
            >
              <span style={{ flex: 1 }}>{f.question}</span>
              <m.span className="rp-faq-sign" animate={{ rotate: open ? 45 : 0 }} transition={SPRING_SOFT}>
                <Icon name="mais" size={18} />
              </m.span>
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <m.div
                  key="answer"
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: EASE_OUT }}
                  style={{ overflow: 'hidden' }}
                >
                  <div className="rp-faq-answer">
                    <p className="rp-text rp-muted" style={{ maxWidth: '70ch' }}>{f.answer}</p>
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </m.div>
        );
      })}
    </div>
  );
}
