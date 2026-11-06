'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { kompas, getSituation, NISOL_INFO } from '@/lib/content/kompas';
import { getOrgan } from '@/lib/content/organs';
import { urgencyMeta } from '@/lib/content/systems';
import type { KompasSituation } from '@/lib/content/types';
import ReviewNote from './ReviewNote';

function maxDepth(s: KompasSituation): number {
  const memo = new Map<string, number>();
  const depth = (id: string, seen: Set<string>): number => {
    if (memo.has(id)) return memo.get(id) as number;
    const q = s.questions.find((x) => x.id === id);
    if (!q || seen.has(id)) return 0;
    const next = new Set(seen).add(id);
    const d = 1 + Math.max(0, ...q.options.map((o) => depth(o.next, next)));
    memo.set(id, d);
    return d;
  };
  return depth(s.start, new Set());
}

export default function Kompas() {
  const [slug, setSlug] = useState<string | null>(null);
  const [path, setPath] = useState<string[]>([]);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get('sytuacja');
    const found = s ? getSituation(s) : undefined;
    if (found) {
      setSlug(found.slug);
      setPath([found.start]);
    }
  }, []);

  const situation = slug ? getSituation(slug) : undefined;
  const current = path[path.length - 1];
  const question = situation?.questions.find((q) => q.id === current);
  const result = situation?.results.find((r) => r.id === current);

  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const start = (s: KompasSituation) => {
    setSlug(s.slug);
    setPath([s.start]);
    window.history.replaceState(null, '', `/kompas?sytuacja=${s.slug}`);
    setTimeout(scrollTop, 30);
  };

  const choose = (next: string) => {
    setPath((p) => [...p, next]);
    setTimeout(scrollTop, 30);
  };

  const back = () => setPath((p) => (p.length > 1 ? p.slice(0, -1) : p));

  const reset = () => {
    setSlug(null);
    setPath([]);
    window.history.replaceState(null, '', '/kompas');
  };

  if (!situation) {
    return (
      <div ref={topRef}>
        <h2 style={{ fontSize: '1.5rem' }}>Co się dzieje?</h2>
        <div className="kompas-grid">
          {kompas.map((s) => (
            <button key={s.slug} type="button" className="kompas-tile" onClick={() => start(s)}>
              <span className="icon" aria-hidden="true">
                {s.icon}
              </span>
              {s.title}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const depth = maxDepth(situation);
  const answered = result ? depth : Math.max(0, path.length - 1);

  return (
    <div className="kompas-card" ref={topRef} style={{ scrollMarginTop: '110px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
        <span className="eyebrow" style={{ margin: 0 }}>
          {situation.icon} {situation.title}
        </span>
        <button type="button" className="btn btn-ghost" onClick={reset} style={{ padding: '0.45rem 0.9rem' }}>
          Zmień sytuację
        </button>
      </div>

      <div className="kompas-progress" aria-hidden="true">
        {Array.from({ length: depth + 1 }).map((_, i) => (
          <span key={i} className={i <= answered ? 'done' : ''} />
        ))}
      </div>

      {question && (
        <div className="card" aria-live="polite">
          <h2 style={{ fontSize: '1.6rem' }}>{question.question}</h2>
          {question.hint && <p className="kompas-hint">{question.hint}</p>}
          <div className="kompas-options">
            {question.options.map((o) => (
              <button key={o.label} type="button" className="kompas-option" onClick={() => choose(o.next)}>
                {o.label}
              </button>
            ))}
          </div>
          {path.length > 1 && (
            <button type="button" className="btn btn-ghost" style={{ marginTop: '1.2rem' }} onClick={back}>
              ← Wróć
            </button>
          )}
        </div>
      )}

      {result && (
        <div className="kompas-result" aria-live="polite">
          <div className="kompas-result-head" style={{ background: urgencyMeta[result.urgency].color }}>
            <small>{urgencyMeta[result.urgency].label}</small>
            <h2>{result.title}</h2>
          </div>
          <div className="kompas-result-body">
            {result.urgency === 'red' && (
              <a className="btn btn-primary" href="tel:112" style={{ background: 'var(--red)', fontSize: '1.15rem' }}>
                📞 Zadzwoń na 112
              </a>
            )}
            <div>
              <h4>Gdzie</h4>
              <p style={{ margin: 0 }}>{result.where}</p>
            </div>
            <div>
              <h4>Dlaczego</h4>
              <p style={{ margin: 0 }}>{result.why}</p>
            </div>
            {result.urgency === 'orange' && <p className="kompas-hint" style={{ margin: 0 }}>{NISOL_INFO}</p>}
            {result.bring && (
              <div>
                <h4>Co zabrać</h4>
                <ul>
                  {result.bring.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            )}
            {result.returnIf && (
              <div>
                <h4>Wróć do lekarza lub zadzwoń, gdy</h4>
                <ul>
                  {result.returnIf.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            )}
            {situation.relatedOrgans && situation.relatedOrgans.length > 0 && (
              <div>
                <h4>Dowiedz się więcej</h4>
                <div className="tag-row">
                  {situation.relatedOrgans.map((o) => {
                    const organ = getOrgan(o);
                    return organ ? (
                      <Link key={o} className="chip" href={`/atlas/${o}`}>
                        {organ.name}
                      </Link>
                    ) : null;
                  })}
                </div>
              </div>
            )}
            <div className="kompas-actions">
              <button type="button" className="btn btn-ghost" onClick={back}>
                ← Zmień odpowiedź
              </button>
              <button type="button" className="btn btn-ghost" onClick={reset}>
                Inna sytuacja
              </button>
              {result.urgency !== 'red' && (
                <Link className="btn btn-primary" href="/teczka">
                  Przygotuj Teczkę na wizytę
                </Link>
              )}
            </div>
            <p className="muted" style={{ fontSize: '0.88rem', margin: 0 }}>
              Kompas pomaga zdecydować, gdzie szukać pomocy. Nie stawia diagnozy i nie zastępuje lekarza. Jeśli
              masz wątpliwości – wybierz pilniejszą opcję.
            </p>
          </div>
        </div>
      )}

      {!situation.reviewed && <ReviewNote compact />}
    </div>
  );
}
