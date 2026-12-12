'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import type { TickerItem } from '@/lib/api/publicApi';
import { Icon } from '@/components/brand/icons';
import { EASE_OUT } from '@/components/motion/tokens';

const SECONDS_PER_ITEM = 7;

function TickerEntries({ items, hidden = false }: { items: TickerItem[]; hidden?: boolean }) {
  return (
    <ul className="rp-ticker-list" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item.id} className="rp-ticker-item">
          {item.sourceName && <span className="rp-ticker-source">{item.sourceName}</span>}
          {item.external ? (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer nofollow"
              tabIndex={hidden ? -1 : undefined}
              className="rp-ticker-link"
            >
              {item.title}
              <Icon name="externo" size={14} />
              <span className="rp-sr-only"> (abre em nova aba)</span>
            </a>
          ) : (
            <Link href={item.href} tabIndex={hidden ? -1 : undefined} className="rp-ticker-link">
              {item.title}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

/**
 * Tarja flutuante "Amapá agora": manchetes sobre violência contra a mulher no
 * Amapá (notícias da plataforma + coleta automática moderada no painel).
 *
 * Acessibilidade (WCAG 2.2.2): conteúdo em movimento tem botão de pausa, pausa
 * sozinho com mouse/foco, e vira lista rolável manualmente com
 * `prefers-reduced-motion`. Pode ser fechada; nada é gravado no navegador
 * (nenhum rastro de visita), então reaparece ao recarregar.
 */
export function NewsTicker({ items }: { items: TickerItem[] }) {
  const [open, setOpen] = useState(true);
  const [paused, setPaused] = useState(false);

  if (!items.length) return null;

  const duration = Math.max(30, items.length * SECONDS_PER_ITEM);

  return (
    <>
      {open && <div className="rp-ticker-spacer" aria-hidden="true" />}
      <AnimatePresence>
        {open && (
          <m.section
            className="rp-ticker"
            aria-label="Notícias do Amapá sobre violência contra a mulher"
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.6 }}
          >
            <div className="rp-ticker-label">
              <span className="rp-ticker-dot" aria-hidden="true" />
              <span>Amapá agora</span>
            </div>

            <div className="rp-ticker-viewport" data-paused={paused || undefined}>
              <div className="rp-ticker-track" style={{ animationDuration: `${duration}s` }}>
                <TickerEntries items={items} />
                <TickerEntries items={items} hidden />
              </div>
            </div>

            <div className="rp-ticker-actions">
              <button
                type="button"
                className="rp-ticker-btn"
                onClick={() => setPaused((p) => !p)}
                aria-pressed={paused}
                aria-label={paused ? 'Retomar rolagem das notícias' : 'Pausar rolagem das notícias'}
              >
                <Icon name={paused ? 'play' : 'pausa'} size={16} />
              </button>
              <Link href="/noticias" className="rp-ticker-all">
                Ver todas
              </Link>
              <button type="button" className="rp-ticker-btn" onClick={() => setOpen(false)} aria-label="Fechar faixa de notícias">
                <Icon name="fechar" size={16} />
              </button>
            </div>
          </m.section>
        )}
      </AnimatePresence>
    </>
  );
}
