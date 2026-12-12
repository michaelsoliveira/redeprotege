import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';

export function Footer() {
  return (
    <footer className="rp-footer">
      <div className="rp-container rp-footer-inner">
        <Logo size={20} onDark />
        <p>
          Plataforma de informação, conscientização e encaminhamento à rede de proteção. Não recebe denúncias;
          encaminha aos canais oficiais.
        </p>
        <Link href="/admin/login" className="ci-btn ci-btn--on-dark ci-btn--sm rp-footer-admin">
          Painel administrativo
        </Link>
      </div>
    </footer>
  );
}
