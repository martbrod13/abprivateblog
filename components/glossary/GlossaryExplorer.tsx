'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { glossary, glossaryCategories } from '@/lib/content/glossary';
import type { GlossaryCategory, GlossaryTerm } from '@/lib/content/glossary';
import { getOrgan } from '@/lib/content/organs';
import { compileTerms, findTerms, foldKeepLength } from '@/lib/glossary/match';

function TermCard({ term, open, onToggle }: { term: GlossaryTerm; open: boolean; onToggle: () => void }) {
  const organ = term.organ ? getOrgan(term.organ) : undefined;
  return (
    <div id={term.slug} className={`term-card ${open ? 'is-open' : ''}`}>
      <button type="button" className="term-head" aria-expanded={open} onClick={onToggle}>
        <span>{term.term}</span>
        <span aria-hidden="true">{open ? '–' : '+'}</span>
      </button>
      {open && (
        <div className="term-body">
          <p>{term.plain}</p>
          {term.more && <p className="muted">{term.more}</p>}
          <p className="term-ask">
            <strong>Zapytaj lekarza:</strong> „{term.ask}”
          </p>
          {organ && (
            <Link href={`/atlas/${organ.slug}`} className="chip">
              Atlas ciała: {organ.name}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

export default function GlossaryExplorer() {
  const compiled = useMemo(() => compileTerms(glossary), []);
  const [mode, setMode] = useState<'paste' | 'browse'>('paste');
  const [text, setText] = useState('');
  const [analyzed, setAnalyzed] = useState('');
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<GlossaryCategory | 'all'>('all');
  const [openSet, setOpenSet] = useState<Set<string>>(new Set());

  // link do konkretnego terminu: /slownik#guzek
  useEffect(() => {
    const slug = decodeURIComponent(window.location.hash.slice(1));
    if (slug && glossary.some((t) => t.slug === slug)) {
      setMode('browse');
      setOpenSet(new Set([slug]));
      setTimeout(() => document.getElementById(slug)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
    }
  }, []);

  const toggle = (slug: string) =>
    setOpenSet((s) => {
      const n = new Set(s);
      if (n.has(slug)) n.delete(slug);
      else n.add(slug);
      return n;
    });

  const hits = useMemo(() => (analyzed ? findTerms(analyzed, compiled) : []), [analyzed, compiled]);
  const foundTerms = useMemo(() => {
    const seen = new Set<string>();
    const list: GlossaryTerm[] = [];
    for (const h of hits) {
      if (seen.has(h.slug)) continue;
      seen.add(h.slug);
      const t = glossary.find((x) => x.slug === h.slug);
      if (t) list.push(t);
    }
    return list;
  }, [hits]);

  const segments = useMemo(() => {
    const parts: { text: string; slug?: string }[] = [];
    let pos = 0;
    for (const h of hits) {
      if (h.start > pos) parts.push({ text: analyzed.slice(pos, h.start) });
      parts.push({ text: analyzed.slice(h.start, h.end), slug: h.slug });
      pos = h.end;
    }
    if (pos < analyzed.length) parts.push({ text: analyzed.slice(pos) });
    return parts;
  }, [hits, analyzed]);

  const browseList = useMemo(() => {
    const nq = foldKeepLength(q.trim());
    return glossary
      .filter((t) => cat === 'all' || t.category === cat)
      .filter((t) => !nq || foldKeepLength(`${t.term} ${t.plain}`).includes(nq))
      .sort((a, b) => a.term.localeCompare(b.term, 'pl'));
  }, [q, cat]);

  const jumpTo = (slug: string) => {
    setOpenSet((s) => {
      const n = new Set(s);
      n.delete(`zwin-${slug}`);
      return n;
    });
    setTimeout(() => document.getElementById(`found-${slug}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 40);
  };

  return (
    <div>
      <div className="mode-tabs" role="tablist" aria-label="Tryb słownika">
        <button type="button" role="tab" aria-selected={mode === 'paste'} onClick={() => setMode('paste')}>
          📋 Wklej swój opis
        </button>
        <button type="button" role="tab" aria-selected={mode === 'browse'} onClick={() => setMode('browse')}>
          📖 Przeglądaj słownik
        </button>
      </div>

      {mode === 'paste' ? (
        <div className="glossary-paste">
          <div className="card">
            <label htmlFor="opis" className="field" style={{ display: 'block' }}>
              <strong>Wklej lub przepisz fragment opisu badania</strong>
            </label>
            <textarea
              id="opis"
              className="paste-area"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Np. „Pola płucne bez zmian ogniskowych. Drobne pasma włókniste u podstawy płuca prawego. Kąty przeponowo-żebrowe wolne.”"
            />
            <div className="tag-row" style={{ gap: '0.6rem', marginTop: '0.8rem' }}>
              <button type="button" className="btn btn-primary" onClick={() => setAnalyzed(text)} disabled={!text.trim()}>
                Wyjaśnij trudne słowa
              </button>
              {analyzed && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setText('');
                    setAnalyzed('');
                  }}
                >
                  Wyczyść
                </button>
              )}
            </div>
            <p className="muted" style={{ fontSize: '0.86rem', margin: '0.8rem 0 0' }}>
              🔒 Tekst jest analizowany tylko w Twojej przeglądarce – nie jest nigdzie wysyłany ani zapisywany. Nie wklejaj
              imienia, nazwiska ani numeru PESEL.
            </p>
          </div>

          {analyzed && (
            <div className="glossary-result" aria-live="polite">
              <div className="card">
                <h3 style={{ fontSize: '1.1rem' }}>Twój opis</h3>
                <p className="pasted">
                  {segments.map((s, i) =>
                    s.slug ? (
                      <mark key={i}>
                        <button type="button" onClick={() => jumpTo(s.slug as string)} title="Pokaż wyjaśnienie">
                          {s.text}
                        </button>
                      </mark>
                    ) : (
                      <span key={i}>{s.text}</span>
                    ),
                  )}
                </p>
              </div>

              <h3 style={{ marginTop: '1.5rem' }}>
                {foundTerms.length > 0 ? `Wyjaśnienia (${foundTerms.length})` : 'Nie znaleźliśmy terminów ze słownika'}
              </h3>
              {foundTerms.length === 0 ? (
                <p className="muted">
                  Słownik obejmuje najczęstsze określenia z opisów RTG i tomografii klatki piersiowej oraz spirometrii.
                  Spróbuj przeglądać słownik albo zapytaj o opis lekarza.
                </p>
              ) : (
                <div className="term-list">
                  {foundTerms.map((t) => (
                    <div key={t.slug} id={`found-${t.slug}`}>
                      <TermCard term={t} open={!openSet.has(`zwin-${t.slug}`)} onToggle={() => toggle(`zwin-${t.slug}`)} />
                    </div>
                  ))}
                </div>
              )}

              <div className="review-note" role="note" style={{ marginTop: '1.5rem' }}>
                <span aria-hidden="true">ℹ</span>
                <span>
                  Słownik wyjaśnia znaczenie słów – nie ocenia Twojego wyniku. To, co oznacza opis w Twoim przypadku, zależy
                  od całego badania, objawów i historii choroby. Omów wynik z lekarzem, który zlecił badanie.
                </span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div>
          <div className="glossary-filters">
            <div className="search-box" style={{ flex: 1 }}>
              <span aria-hidden="true">🔎</span>
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Szukaj terminu…" aria-label="Szukaj terminu" />
            </div>
            <div className="tag-row" role="group" aria-label="Kategoria">
              <button type="button" className="chip-btn" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>
                Wszystkie
              </button>
              {glossaryCategories.map((c) => (
                <button key={c.id} type="button" className="chip-btn" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
                  {c.name}
                </button>
              ))}
            </div>
          </div>
          <div className="term-list">
            {browseList.map((t) => (
              <TermCard key={t.slug} term={t} open={openSet.has(t.slug)} onToggle={() => toggle(t.slug)} />
            ))}
            {browseList.length === 0 && <p className="muted">Brak terminów pasujących do wyszukiwania.</p>}
          </div>
        </div>
      )}
    </div>
  );
}
