import { jwtVerify } from 'jose';

export const SESSION_COOKIE_NAME = process.env.COOKIE_NAME || 'rp_session';
const SESSION_MAX_AGE_SECONDS = 8 * 60 * 60; // 8h, matches JWT_EXPIRES_IN on the API

export interface SessionPayload {
  sub: string;
  email: string;
  role: 'ADMIN' | 'EDITOR';
}

function secretKey() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET não configurado.');
  return new TextEncoder().encode(secret);
}

/** Verifies the rp_session JWT locally (no network round-trip) — used by middleware.ts and server components. */
export async function verifySession(token: string | undefined): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey());
    if (!payload.sub || !payload.email || !payload.role) return null;
    return { sub: payload.sub as string, email: payload.email as string, role: payload.role as 'ADMIN' | 'EDITOR' };
  } catch {
    return null;
  }
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict' as const,
    path: '/',
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}
