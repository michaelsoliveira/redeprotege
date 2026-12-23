'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/brand/icons';

/**
 * Safety-critical: instantly disguises the site. No network dependency (the
 * /tempo route is prefetched on mount), and uses router.replace — not push —
 * so the browser's Back button does not return to the real content.
 *
 * Also listens for a triple-tap of Escape, a common quick-exit convention on
 * domestic-violence support sites, for situations where clicking a button is
 * too risky or too slow.
 *
 * Known limitation (see /direitos FAQ for the same disclaimer shown to
 * users): this does not clear browser history or any OS/network-level trace.
 */
export function QuickExitButton() {
  const router = useRouter();
  const escapeTapsRef = useRef<number[]>([]);

  useEffect(() => {
    router.prefetch('/tempo');
  }, [router]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      const now = Date.now();
      const taps = escapeTapsRef.current.filter((t) => now - t < 1200);
      taps.push(now);
      escapeTapsRef.current = taps;
      if (taps.length >= 3) {
        escapeTapsRef.current = [];
        exit();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function exit() {
    router.replace('/tempo');
  }

  return (
    <button
      type="button"
      onClick={exit}
      className="rp-exit"
      aria-label="Sair do site: saída rápida (ou pressione Esc três vezes)"
      title="Sair rápido (Esc x3)"
    >
      <Icon name="sair" size={18} />
      Sair do site
    </button>
  );
}
