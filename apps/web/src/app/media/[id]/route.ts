import { NextRequest, NextResponse } from 'next/server';

const INTERNAL_API_URL = process.env.INTERNAL_API_URL || 'http://api:4000';

/**
 * Serve as imagens das notícias pelo mesmo domínio (CSP `img-src 'self'`).
 * A API nunca é exposta: este handler busca o binário na rede interna. Os
 * arquivos são imutáveis por id, então o cache do navegador pode ser longo.
 */
export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-z0-9]{10,40}$/i.test(id)) return new NextResponse(null, { status: 404 });

  const res = await fetch(`${INTERNAL_API_URL}/public/media/${id}`, { cache: 'no-store' });
  if (!res.ok || !res.body) return new NextResponse(null, { status: res.status === 404 ? 404 : 502 });

  return new NextResponse(res.body, {
    status: 200,
    headers: {
      'Content-Type': res.headers.get('Content-Type') || 'image/webp',
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
