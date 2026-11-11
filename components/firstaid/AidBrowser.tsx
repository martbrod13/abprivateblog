'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { aidCategories, firstAid } from '@/lib/content/firstaid';
import type { AidCategory } from '@/lib/content/firstaid';
import { normalize } from '@/lib/content/search';

// Przeglądarka sytuacji pierwszej pomocy: wyszukiwarka + kategorie.

export default function AidBrowser() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<AidCategory | 'all'>('all');

  const list = useMemo(() => {
    const nq = normalize(q);
    return firstAid.filter((a) => {
      if (cat !== 'all' && a.category !== cat) return false;
      if (nq.length < 2) return true;
      const hay = normalize([a.title, a.short, a.hook, ...a.recognize].join(' '));
      return nq.split(' ').every((w) => hay.includes(w) || (w.length > 4 && hay.includes(w.slice(0, -2))));
    });
  }, [q, cat]);

  const groups = aidCategories
    .map((c) => ({ ...c, items: list.filter((a) => a.category === c.id) }))
    .filter((g) => g.items.length > 0);

  return (
    <div>
      <div className="glossary-filters">
        <div className="search-box" style={{ flex: 1, minWidth: 240 }}>
          <span aria-hidden="true">🔎</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Co się stało? np. kleszcz, oparzenie, nie oddycha…"
            aria-label="Wyszukaj sytuację"
          />
        </div>
      </div>
      <div className="tag-row" role="group" aria-label="Kategoria" style={{ marginBottom: '1.2rem' }}>
        <button type="button" className="chip-btn" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>
          Wszystkie ({firstAid.length})
        </button>
        {aidCategories.map((c) => (
          <button key={c.id} type="button" className="chip-btn" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
            <span aria-hidden="true">{c.icon}</span> {c.name}
          </button>
        ))}
      </div>

      {groups.length === 0 && (
        <div className="card">
          <p style={{ margin: 0 }}>
            Nie mamy karty dla tej sytuacji. W razie zagrożenia życia dzwoń na <a href="tel:112">112</a> – dyspozytor
            poprowadzi Cię krok po kroku.
          </p>
        </div>
      )}

      {groups.map((g) => (
        <section key={g.id} style={{ marginBottom: '2rem' }}>
          <h3 className="aid-group-title">
            <span aria-hidden="true">{g.icon}</span> {g.name}
          </h3>
          <div className="aid-grid">
            {g.items.map((a) => (
              <Link key={a.slug} href={`/pierwsza-pomoc/${a.slug}`} className="aid-card" style={{ borderTopColor: a.color }}>
                <span className="aid-icon" aria-hidden="true">
                  {a.icon}
                </span>
                <strong>{a.title}</strong>
                <span className="aid-hook" style={{ color: a.color }}>
                  {a.hook}
                </span>
                <span className="muted aid-short">{a.short}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
