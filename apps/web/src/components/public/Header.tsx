'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { m } from 'motion/react';
import { SPRING_SOFT } from '@/components/motion/tokens';
import { Logo } from '@/components/brand/Logo';
import { QuickExitButton } from './QuickExitButton';

const NAV_ITEMS = [
  { href: '/entenda', label: 'Entenda a violência' },
  { href: '/quiz', label: 'Isso é violência?' },
  { href: '/direitos', label: 'Seus direitos' },
  { href: '/ajuda', label: 'Onde buscar ajuda' },
  { href: '/noticias', label: 'Notícias' },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="rp-header">
      <div className="rp-container rp-header-inner">
        <Link href="/" aria-label="RedeProtege, página inicial" style={{ textDecoration: 'none' }}>
          <Logo size={22} />
        </Link>

        <nav className="rp-nav" aria-label="Principal">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link key={item.href} href={item.href} className="rp-nav-link" aria-current={active ? 'page' : undefined}>
                {/* Indicador compartilhado: desliza entre os links ao navegar. */}
                {active && <m.span layoutId="rp-nav-pill" className="rp-nav-pill" transition={SPRING_SOFT} aria-hidden="true" />}
                <span style={{ position: 'relative' }}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="rp-header-exit">
          <QuickExitButton />
        </div>
      </div>
    </header>
  );
}
