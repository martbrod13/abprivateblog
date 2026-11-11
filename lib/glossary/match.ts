import type { GlossaryTerm } from '@/lib/content/glossary';

// Wyszukiwanie terminów słownika we wklejonym opisie badania.
// Działa wyłącznie w przeglądarce – tekst nie jest nigdzie wysyłany.

/** Małe litery bez polskich znaków, z zachowaniem długości tekstu (indeksy pasują do oryginału). */
export function foldKeepLength(input: string): string {
  let out = '';
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === 'ł' || ch === 'Ł') {
      out += 'l';
      continue;
    }
    const base = ch.toLowerCase().normalize('NFD')[0] ?? ch;
    out += base.length === 1 ? base : ch;
  }
  return out;
}

export interface TermHit {
  start: number;
  end: number;
  slug: string;
}

export function compileTerms(terms: GlossaryTerm[]): { slug: string; re: RegExp }[] {
  const out: { slug: string; re: RegExp }[] = [];
  for (const t of terms) {
    for (const p of t.match) {
      // wzorzec zaczynający się od litery dopasowujemy tylko od początku słowa
      const src = /^[a-z0-9]/.test(p) ? `\\b${p}` : p;
      try {
        out.push({ slug: t.slug, re: new RegExp(src, 'g') });
      } catch {
        /* błędny wzorzec – pomijamy */
      }
    }
  }
  return out;
}

export function findTerms(text: string, compiled: { slug: string; re: RegExp }[]): TermHit[] {
  const folded = foldKeepLength(text);
  const hits: TermHit[] = [];
  for (const { slug, re } of compiled) {
    re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(folded)) !== null) {
      if (m[0].length === 0) {
        re.lastIndex++;
        continue;
      }
      // rozszerz dopasowanie do końca słowa, żeby podświetlić całe słowo
      let end = m.index + m[0].length;
      while (end < folded.length && /[a-z0-9]/.test(folded[end])) end++;
      hits.push({ start: m.index, end, slug });
    }
  }
  hits.sort((a, b) => a.start - b.start || b.end - a.end);
  const result: TermHit[] = [];
  let lastEnd = -1;
  for (const h of hits) {
    if (h.start >= lastEnd) {
      result.push(h);
      lastEnd = h.end;
    }
  }
  return result;
}
