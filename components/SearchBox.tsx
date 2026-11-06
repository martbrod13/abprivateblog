'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { buildSearchIndex, searchItems } from '@/lib/content/search';

export default function SearchBox({ placeholder = 'Np. kaszel, duszność, wątroba…' }: { placeholder?: string }) {
  const index = useMemo(() => buildSearchIndex(), []);
  const [q, setQ] = useState('');
  const [focused, setFocused] = useState(false);
  const results = useMemo(() => searchItems(index, q), [index, q]);
  const open = focused && q.trim().length >= 2;

  return (
    <div className="search" onBlur={(e) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
    }}>
      <div className="search-box">
        <span aria-hidden="true">🔎</span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setFocused(true)}
          placeholder={placeholder}
          aria-label="Opisz, co się dzieje, albo wpisz nazwę narządu"
          autoComplete="off"
        />
      </div>
      {open && (
        <ul className="search-results" role="listbox">
          {results.length === 0 ? (
            <li className="search-empty">
              Brak wyników. Spróbuj innego słowa albo wybierz sytuację w <Link href="/kompas">Kompasie</Link>.
            </li>
          ) : (
            results.map((r) => (
              <li key={r.href} role="option" aria-selected="false">
                <Link href={r.href}>
                  <span>{r.title}</span>
                  <small>{r.kind}</small>
                </Link>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
