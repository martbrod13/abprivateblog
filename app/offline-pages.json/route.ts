import { firstAid } from '@/lib/content/firstaid';

// Lista stron, które service worker (public/sw.js) zapisuje na urządzeniu,
// żeby pierwsza pomoc działała bez internetu.

export const dynamic = 'force-static';

export function GET() {
  const pages = [
    '/offline',
    '/pierwsza-pomoc',
    '/pierwsza-pomoc/sciagawka',
    ...firstAid.map((a) => `/pierwsza-pomoc/${a.slug}`),
  ];
  return Response.json({ pages });
}
