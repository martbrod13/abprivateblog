import { organs } from './organs';
import { kompas } from './kompas';
import { comparisons } from './comparisons';
import { posts } from './posts';
import { symptoms } from './symptoms';
import { specialists } from './specialists';
import { glossary } from './glossary';
import { firstAid } from './firstaid';

export type SearchKind = 'Pierwsza pomoc' | 'Słownik' | 'Do kogo z tym?' | 'Specjalista' | 'Kompas' | 'Narząd' | 'Porównanie' | 'Z gabinetu' | 'Narzędzie';

export interface SearchItem {
  title: string;
  href: string;
  kind: SearchKind;
  text: string;
}

export function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ł/g, 'l')
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [];
  for (const a of firstAid) {
    items.push({
      title: `${a.title} – pierwsza pomoc`,
      href: `/pierwsza-pomoc/${a.slug}`,
      kind: 'Pierwsza pomoc',
      text: normalize([a.title, a.short, a.hook, ...a.recognize, 'pierwsza pomoc ratunek co robić'].join(' ')),
    });
  }
  for (const s of symptoms) {
    items.push({
      title: s.name,
      href: `/do-kogo/${s.slug}`,
      kind: 'Do kogo z tym?',
      text: normalize([s.name, ...s.keywords, s.intro].join(' ')),
    });
  }
  for (const s of specialists) {
    items.push({
      title: s.name,
      href: `/specjalisci/${s.slug}`,
      kind: 'Specjalista',
      text: normalize([s.name, s.field, ...s.goWith].join(' ')),
    });
  }
  for (const s of kompas) {
    items.push({
      title: s.title,
      href: `/kompas?sytuacja=${s.slug}`,
      kind: 'Kompas',
      text: normalize([s.title, ...s.keywords].join(' ')),
    });
  }
  for (const t of glossary) {
    items.push({
      title: t.term,
      href: `/slownik#${t.slug}`,
      kind: 'Słownik',
      text: normalize([t.term, t.plain, 'opis rtg tomografia wynik'].join(' ')),
    });
  }
  for (const o of organs) {
    items.push({
      title: o.name,
      href: `/atlas/${o.slug}`,
      kind: 'Narząd',
      text: normalize([o.name, o.tagline, o.what, ...o.trouble.signs].join(' ')),
    });
  }
  for (const c of comparisons) {
    items.push({
      title: c.title,
      href: `/czym-sie-rozni/${c.slug}`,
      kind: 'Porównanie',
      text: normalize([c.title, c.a, c.b, c.intro].join(' ')),
    });
  }
  for (const p of posts) {
    items.push({
      title: p.title,
      href: `/z-gabinetu/${p.slug}`,
      kind: 'Z gabinetu',
      text: normalize([p.title, p.question, ...p.tags].join(' ')),
    });
  }
  items.push(
    { title: 'Jakość powietrza dziś', href: '/powietrze', kind: 'Narzędzie', text: normalize('smog powietrze pył pm10 pm2.5 zanieczyszczenie jakość powietrza') },
    { title: 'Trener oddechu', href: '/oddech', kind: 'Narzędzie', text: normalize('ćwiczenia oddechowe oddech przepona pochp stres trener oddechu') },
    { title: 'Jak używać inhalatora', href: '/inhalatory', kind: 'Narzędzie', text: normalize('inhalator inhalatory aerozol proszkowy kapsułki spejser komora astma pochp technika wziewny') },
    { title: 'Palenie i płuca – spirometria i licznik', href: '/palenie', kind: 'Narzędzie', text: normalize('palenie papierosy rzucanie palenia rzucić spirometria pochp licznik paczkolata nikotyna e-papierosy') },
    { title: 'Teczka na wizytę', href: '/teczka', kind: 'Narzędzie', text: normalize('wizyta przygotowanie leki pytania paczkolata palenie teczka') },
  );
  return items;
}

export function searchItems(index: SearchItem[], query: string, limit = 8): SearchItem[] {
  const q = normalize(query);
  if (q.length < 2) return [];
  const words = q.split(' ').filter((w) => w.length > 1);
  const scored = index
    .map((item) => {
      let score = 0;
      const title = normalize(item.title);
      for (const w of words) {
        if (title.includes(w)) score += 3;
        else if (item.text.includes(w)) score += 1;
        else if (w.length > 4 && item.text.includes(w.slice(0, w.length - 2))) score += 0.5;
      }
      if (item.kind === 'Do kogo z tym?') score += 0.4;
      if (item.kind === 'Kompas') score += 0.2;
      return { item, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((x) => x.item);
}
