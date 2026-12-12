import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME, verifySession } from '@/lib/auth/session';

/**
 * O App Router emite scripts inline (payload do RSC e bootstrap de hidratação).
 * Com `script-src 'self'` puro o navegador bloqueia esses scripts, a hidratação
 * falha e o React descarta o HTML do servidor — a página fica em branco. Por
 * isso a CSP é montada aqui, por requisição, com um nonce: o Next lê o nonce do
 * header `Content-Security-Policy` da requisição e o aplica nos próprios
 * scripts. Os demais headers de segurança seguem estáticos em `next.config.js`.
 */
function buildCsp(nonce: string): string {
  // Em dev o webpack usa devtool `eval-source-map`: cada módulo é avaliado dentro
  // de um `eval()`. Sem 'unsafe-eval' o runtime carrega mas nenhum módulo roda —
  // o React não hidrata e os formulários caem no submit nativo do HTML. O build
  // de produção não usa eval, então a diretiva fica restrita ao dev.
  const evalDirective = process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : '';

  return [
    "default-src 'self'",
    // 'strict-dynamic' faz o navegador confiar nos scripts carregados pelos
    // scripts com nonce; 'self' fica como fallback para browsers antigos.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${evalDirective}`,
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    "img-src 'self' data:",
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "form-action 'self'",
    "base-uri 'self'",
    "object-src 'none'",
  ].join('; ');
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const nonce = crypto.randomUUID().replace(/-/g, '');
  const csp = buildCsp(nonce);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('Content-Security-Policy', csp);

  const withCsp = (response: NextResponse) => {
    response.headers.set('Content-Security-Policy', csp);
    return response;
  };

  const isAdminRoute = pathname.startsWith('/admin');
  const isLoginRoute = pathname === '/admin/login';

  if (!isAdminRoute || isLoginRoute) {
    return withCsp(NextResponse.next({ request: { headers: requestHeaders } }));
  }

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySession(token);

  if (!session) {
    const loginUrl = new URL('/admin/login', request.url);
    return withCsp(NextResponse.redirect(loginUrl));
  }

  return withCsp(NextResponse.next({ request: { headers: requestHeaders } }));
}

export const config = {
  // Todas as rotas de documento. Assets estáticos ficam de fora: não têm script
  // inline e continuam cobertos pelos headers do next.config.js.
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
