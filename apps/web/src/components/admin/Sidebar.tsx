'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { m } from 'motion/react';
import { Logo } from '@/components/brand/Logo';
import { SPRING_SOFT } from '@/components/motion/tokens';
import { Icon } from '@/components/brand/icons';

const NAV_ITEMS = [
  { href: '/admin/dashboard', label: 'Dashboard' },
  { href: '/admin/conteudos', label: 'Conteúdos' },
  { href: '/admin/noticias', label: 'Notícias' },
  { href: '/admin/noticias-automaticas', label: 'Manchetes automáticas' },
  { href: '/admin/tipos-violencia', label: 'Tipos de violência' },
  { href: '/admin/direitos', label: 'Direitos' },
  { href: '/admin/servicos', label: 'Serviços' },
  { href: '/admin/situacoes', label: 'Situações (quiz)' },
  { href: '/admin/organizacoes', label: 'Organizações' },
  { href: '/admin/telefones', label: 'Telefones úteis' },
  { href: '/admin/perguntas-frequentes', label: 'Perguntas frequentes' },
  { href: '/admin/fontes', label: 'Fontes oficiais' },
];

export function Sidebar({ userEmail, userRole }: { userEmail: string; userRole: string }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  return (
    <aside className="ci-sidebar">
      <div className="ci-sb-brand">
        <span className="ci-sb-brand-text">
          <Logo size={20} />
          <span className="ci-sb-brand-plan">Painel administrativo</span>
        </span>
      </div>

      <nav className="ci-sb-section">
        <ul className="ci-sb-list">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link href={item.href} className={`ci-sb-item${active ? ' is-active' : ''}`} aria-current={active ? 'page' : undefined}>
                  {active && <m.span layoutId="ci-sb-pill" className="ci-sb-pill" transition={SPRING_SOFT} aria-hidden="true" />}
                  <span className="ci-sb-item-label">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="ci-sb-footer">
        <Link href="/" className="ci-sb-item">Voltar ao site público</Link>
        <button className="ci-sb-user" title={userEmail}>
          <span className="ci-sb-avatar">{userEmail.slice(0, 2).toUpperCase()}</span>
          <span className="ci-sb-user-text">
            <span className="ci-sb-user-name">{userEmail}</span>
            <span className="ci-sb-user-email">{userRole === 'ADMIN' ? 'Administrador' : 'Editor'}</span>
          </span>
        </button>
        <button type="button" className="ci-sb-logout" onClick={logout}>
          <Icon name="sair" size={16} />
          Sair
        </button>
      </div>
    </aside>
  );
}
