import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME } from '@/lib/auth/session';

const INTERNAL_API_URL = process.env.INTERNAL_API_URL || 'http://api:4000';
const APP_URL = process.env.NEXT_PUBLIC_APP_URL;

/**
 * BFF proxy: the browser only ever talks to this same-origin route, never to
 * the internal Nest API directly. Forwards the rp_session JWT as a Bearer
 * token; Nest's own JwtAuthGuard/RolesGuard independently re-validate it.
 *
 * CSRF: SameSite=Strict on rp_session is the primary control (the cookie is
 * simply not attached to cross-site requests); this proxy adds a second,
 * explicit check by rejecting any mutating request whose Origin header does
 * not match this app's own origin.
 */
async function proxy(request: NextRequest, params: { path: string[] }) {
  if (request.method !== 'GET') {
    const origin = request.headers.get('origin');
    if (APP_URL && origin && origin !== APP_URL) {
      return NextResponse.json({ message: 'Origem inválida.' }, { status: 403 });
    }
  }

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return NextResponse.json({ message: 'Não autenticado.' }, { status: 401 });

  const targetPath = `/admin/${params.path.join('/')}`;
  const search = request.nextUrl.search;
  // Corpo repassado como bytes, com o Content-Type original: JSON dos
  // formulários e também multipart/form-data do upload de imagens.
  const hasBody = !['GET', 'HEAD'].includes(request.method);
  const body = hasBody ? await request.arrayBuffer() : undefined;
  const contentType = request.headers.get('content-type');

  const apiRes = await fetch(`${INTERNAL_API_URL}${targetPath}${search}`, {
    method: request.method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body && body.byteLength ? { 'Content-Type': contentType || 'application/json' } : {}),
    },
    body: body && body.byteLength ? body : undefined,
    cache: 'no-store',
  });

  const responseBody = await apiRes.text();
  return new NextResponse(responseBody || null, {
    status: apiRes.status,
    headers: { 'Content-Type': apiRes.headers.get('Content-Type') || 'application/json' },
  });
}

type RouteContext = { params: Promise<{ path: string[] }> };

export async function GET(request: NextRequest, { params }: RouteContext) {
  return proxy(request, await params);
}
export async function POST(request: NextRequest, { params }: RouteContext) {
  return proxy(request, await params);
}
export async function PATCH(request: NextRequest, { params }: RouteContext) {
  return proxy(request, await params);
}
export async function DELETE(request: NextRequest, { params }: RouteContext) {
  return proxy(request, await params);
}
