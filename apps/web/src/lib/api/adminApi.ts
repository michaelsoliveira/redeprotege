import { cookies } from 'next/headers';
import { SESSION_COOKIE_NAME } from '../auth/session';

const INTERNAL_API_URL = process.env.INTERNAL_API_URL || 'http://api:4000';

/**
 * Server-only helper that forwards the visitor's rp_session JWT to the
 * internal Nest API as a Bearer token. Used directly by (admin) Server
 * Components for reads, and by app/api/admin/[...path]/route.ts (the BFF
 * proxy) for writes coming from client-side forms.
 */
export async function adminFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = (await cookies()).get(SESSION_COOKIE_NAME)?.value;

  const res = await fetch(`${INTERNAL_API_URL}${path}`, {
    ...init,
    headers: {
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
    cache: 'no-store',
  });

  if (!res.ok) {
    const message = await res.text().catch(() => res.statusText);
    throw new Error(message || `Falha na requisição admin: ${res.status}`);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

export const adminApi = {
  kpis: () => adminFetch('/admin/dashboard/kpis'),
  contentOverview: () => adminFetch('/admin/dashboard/content-overview'),

  list: <T>(entity: string) => adminFetch<T[]>(`/admin/${entity}`),
  get: <T>(entity: string, id: string) => adminFetch<T>(`/admin/${entity}/${id}`),
  create: <T>(entity: string, data: unknown) =>
    adminFetch<T>(`/admin/${entity}`, { method: 'POST', body: JSON.stringify(data) }),
  update: <T>(entity: string, id: string, data: unknown) =>
    adminFetch<T>(`/admin/${entity}/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  remove: (entity: string, id: string) => adminFetch(`/admin/${entity}/${id}`, { method: 'DELETE' }),
  publish: <T>(entity: string, id: string) => adminFetch<T>(`/admin/${entity}/${id}/publish`, { method: 'PATCH' }),
  unpublish: <T>(entity: string, id: string) => adminFetch<T>(`/admin/${entity}/${id}/unpublish`, { method: 'PATCH' }),

  sources: () => adminFetch('/admin/sources'),
};
