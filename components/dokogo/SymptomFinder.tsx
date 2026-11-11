'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { regions, symptoms } from '@/lib/content/symptoms';
import type { RegionId } from '@/lib/content/symptoms';
import { getSpecialist } from '@/lib/content/specialists';
import { normalize } from '@/lib/content/search';
import BodyMap from './BodyMap';

const MAP_REGIONS: RegionId[] = ['glowa', 'szyja', 'klatka', 'brzuch', 'miednica', 'konczyny'];

export default function SymptomFinder() {
  const [region, setRegion] = useState<RegionId | null>(null);
  const [q, setQ] = useState('');

  useEffect(() => {
    const r = new URLSearchParams(window.location.search).get('obszar');
    if (r && regions.some((x) => x.id === r)) setRegion(r as RegionId);
  }, []);

  const choose = (id: RegionId | null) => {
    setRegion((cur) => (cur === id ? null : id));
    setQ('');
    const next = region === id ? null : id;
    window.history.replaceState(null, '', next ? `/do-kogo?obszar=${next}` : '/do-kogo');
  };

  const results = useMemo(() => {
    const nq = normalize(q);
    if (nq.length >= 2) {
      const words = nq.split(' ').filter((w) => w.length > 1);
      return symptoms
        .map((s) => {
          const hay = normalize([s.name, ...s.keywords, s.intro].join(' '));
          const title = normalize(s.name);
          let score = 0;
          for (const w of words) {
            if (title.includes(w)) score += 3;
            else if (hay.includes(w)) score += 1;
            else if (w.length > 4 && hay.includes(w.slice(0, -2))) score += 0.5;
          }
          return { s, score };
        })
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((x) => x.s);
    }
    return region ? symptoms.filter((s) => s.region === region) : symptoms;
  }, [q, region]);

  const regionName = region ? regions.find((r) => r.id === region)?.name : null;

  return (
    <div className="finder">
      <div className="finder-map">
        <BodyMap selected={region} onSelect={choose} />
        <div className="finder-chips" role="group" aria-label="Inne obszary">
          {regions
            .filter((r) => !MAP_REGIONS.includes(r.id))
            .map((r) => (
              <button key={r.id} type="button" className="chip-btn" aria-pressed={region === r.id} onClick={() => choose(r.id)}>
                <span aria-hidden="true">{r.icon}</span> {r.name}
              </button>
            ))}
        </div>
      </div>

      <div>
        <div className="search-box">
          <span aria-hidden="true">🔎</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Wpisz objaw, np. kaszel, zgaga, ból pleców…"
            aria-label="Wpisz objaw"
          />
        </div>

        <div className="finder-head">
          <h2>{q.trim().length >= 2 ? 'Wyniki wyszukiwania' : regionName ?? 'Wszystkie objawy'}</h2>
          {region && q.trim().length < 2 && (
            <button type="button" className="link-btn" onClick={() => choose(region)}>
              Pokaż wszystkie
            </button>
          )}
        </div>

        {results.length === 0 ? (
          <div className="card">
            <p style={{ margin: 0 }}>
              Nie mamy jeszcze karty dla tego objawu. Zacznij od lekarza rodzinnego – albo sprawdź w{' '}
              <Link href="/kompas">Kompasie</Link>, jak pilna jest sytuacja.
            </p>
          </div>
        ) : (
          <ul className="symptom-list">
            {results.map((s) => {
              const first = getSpecialist(s.firstStep.specialist);
              const top = s.specialists.slice(0, 3).map((x) => getSpecialist(x.slug)?.name.split(' (')[0]).filter(Boolean);
              return (
                <li key={s.slug}>
                  <Link href={`/do-kogo/${s.slug}`} className="symptom-item">
                    <span className="symptom-name">{s.name}</span>
                    <span className="symptom-route">
                      <b>{first?.name.split(' (')[0]}</b>
                      {top.length > 0 && <> → {top.join(', ')}</>}
                    </span>
                    {s.urgent.length > 0 && (
                      <span className="symptom-alert" title="Karta zawiera sygnały alarmowe">
                        ● sprawdź sygnały alarmowe
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
