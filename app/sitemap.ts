import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { organs } from '@/lib/content/organs';
import { comparisons } from '@/lib/content/comparisons';
import { posts } from '@/lib/content/posts';
import { symptoms } from '@/lib/content/symptoms';
import { specialists } from '@/lib/content/specialists';
import { firstAid } from '@/lib/content/firstaid';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, '');
  const staticPaths = ['', '/kompas', '/atlas', '/czym-sie-rozni', '/z-gabinetu', '/teczka', '/lekarz', '/informacje', '/powietrze', '/oddech', '/inhalatory', '/do-kogo', '/specjalisci', '/sciezka-pacjenta', '/palenie', '/slownik', '/pierwsza-pomoc', '/pierwsza-pomoc/sciagawka'];
  return [
    ...staticPaths.map((p) => ({ url: `${base}${p}` })),
    ...organs.map((o) => ({ url: `${base}/atlas/${o.slug}` })),
    ...comparisons.map((c) => ({ url: `${base}/czym-sie-rozni/${c.slug}` })),
    ...symptoms.map((s) => ({ url: `${base}/do-kogo/${s.slug}` })),
    ...specialists.map((s) => ({ url: `${base}/specjalisci/${s.slug}` })),
    ...firstAid.map((a) => ({ url: `${base}/pierwsza-pomoc/${a.slug}` })),
    ...posts.map((p) => ({ url: `${base}/z-gabinetu/${p.slug}`, lastModified: p.date })),
  ];
}
