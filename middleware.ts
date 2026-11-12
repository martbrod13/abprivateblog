import { NextResponse, type NextRequest } from 'next/server';

// Hasło na ukrytą stronę recenzji (/recenzja).
// Hasło ustawiasz w Vercelu: Project → Settings → Environment Variables → REVIEW_PASSWORD.
// Przeglądarka zapyta o nie raz (login może być dowolny, liczy się hasło) i zapamięta je do zamknięcia.
// Lokalnie (npm run dev) bez ustawionego hasła strona jest otwarta, żeby łatwo było pracować.

export const config = {
  matcher: ['/recenzja', '/recenzja/:path*'],
};

function passwordFrom(header: string | null): string | null {
  if (!header || !header.startsWith('Basic ')) return null;
  try {
    const decoded = new TextDecoder().decode(Uint8Array.from(atob(header.slice(6)), (c) => c.charCodeAt(0)));
    const i = decoded.indexOf(':');
    return i === -1 ? null : decoded.slice(i + 1);
  } catch {
    return null;
  }
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

const noIndex = { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' };

export function middleware(req: NextRequest) {
  const expected = process.env.REVIEW_PASSWORD;

  if (!expected) {
    if (process.env.NODE_ENV !== 'production') {
      const res = NextResponse.next();
      Object.entries(noIndex).forEach(([k, v]) => res.headers.set(k, v));
      return res;
    }
    return new NextResponse(
      'Strona recenzji jest wyłączona: w ustawieniach Vercela nie ustawiono zmiennej REVIEW_PASSWORD.',
      { status: 503, headers: { ...noIndex, 'Content-Type': 'text/plain; charset=utf-8' } },
    );
  }

  const given = passwordFrom(req.headers.get('authorization'));
  if (given !== null && safeEqual(given, expected)) {
    const res = NextResponse.next();
    Object.entries(noIndex).forEach(([k, v]) => res.headers.set(k, v));
    return res;
  }

  return new NextResponse('Ta strona wymaga hasła.', {
    status: 401,
    headers: {
      ...noIndex,
      'Content-Type': 'text/plain; charset=utf-8',
      'WWW-Authenticate': 'Basic realm="Recenzja tresci", charset="UTF-8"',
    },
  });
}
