import { Logo } from '@/components/brand/Logo';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { PageTransition } from '@/components/motion/primitives';
import { LoginForm } from './LoginForm';

export const metadata = { title: 'Entrar · Painel administrativo · RedeProtege' };

// A CSP do middleware usa nonce por requisição, e o Next só consegue injetá-lo
// em páginas renderizadas por requisição. Prerenderizada, esta página vinha com
// HTML gravado no build, sem nonce — o navegador bloqueava todos os scripts, o
// formulário não hidratava e o submit caía no GET nativo do HTML.
export const dynamic = 'force-dynamic';

export default function AdminLoginPage() {
  return (
    <MotionProvider>
      <div className="ci-login--centered">
        <PageTransition>
          <div className="ci-login-card">
            <div className="ci-login-card-head">
              <Logo size={24} />
              <div>
                <h1 className="ci-login-title">Painel administrativo</h1>
                <p className="ci-login-sub">Gestão de conteúdo da plataforma</p>
              </div>
            </div>
            <LoginForm />
          </div>
        </PageTransition>
      </div>
    </MotionProvider>
  );
}
