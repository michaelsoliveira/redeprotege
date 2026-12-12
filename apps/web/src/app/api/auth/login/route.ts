import { NextRequest, NextResponse } from 'next/server';
import { sessionCookieOptions, SESSION_COOKIE_NAME } from '@/lib/auth/session';

const INTERNAL_API_URL = process.env.INTERNAL_API_URL || 'http://api:4000';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body?.email || !body?.password) {
    return NextResponse.json({ message: 'E-mail e senha são obrigatórios.' }, { status: 400 });
  }

  const apiRes = await fetch(`${INTERNAL_API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Real-IP': request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for') || '',
    },
    body: JSON.stringify({ email: body.email, password: body.password }),
  });

  if (!apiRes.ok) {
    const err = await apiRes.json().catch(() => ({ message: 'Credenciais inválidas.' }));
    return NextResponse.json({ message: err.message || 'Credenciais inválidas.' }, { status: apiRes.status });
  }

  const data = await apiRes.json();
  const response = NextResponse.json({ user: data.user });
  response.cookies.set(SESSION_COOKIE_NAME, data.accessToken, sessionCookieOptions());
  return response;
}
