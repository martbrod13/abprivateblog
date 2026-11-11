'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import type { Organ } from '@/lib/content/types';
import { getOrgan } from '@/lib/content/organs';
import { systems } from '@/lib/content/systems';
import { symptoms } from '@/lib/content/symptoms';
import { getSpecialist } from '@/lib/content/specialists';
import OrganIcon from './OrganIcon';
import ReviewNote from '@/components/ReviewNote';

interface Props {
  organ: Organ;
  onClose: () => void;
  onSelect: (slug: string) => void;
  /** z której strony wysuwa się panel – w hero model stoi po prawej, więc panel wjeżdża z lewej */
  side?: 'left' | 'right';
}

export default function OrganDrawer({ organ, onClose, onSelect, side = 'right' }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 });
  }, [organ.slug]);

  const organSystems = systems.filter((s) => organ.systems.includes(s.id));
  const organSymptoms = symptoms.filter((s) => s.organs?.includes(organ.slug));

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} aria-hidden="true" />
      <div className={`drawer ${side === 'left' ? 'drawer-left' : ''}`} role="dialog" aria-modal="true" aria-labelledby="drawer-title" ref={panelRef}>
        <div className="drawer-head">
          <OrganIcon slug={organ.slug} />
          <div style={{ flex: 1 }}>
            <div className="tag-row" style={{ marginBottom: '0.3rem' }}>
              {organSystems.map((s) => (
                <span key={s.id} className="chip">
                  <i style={{ width: 8, height: 8, borderRadius: '50%', background: s.color, display: 'inline-block' }} />
                  Układ {s.name.toLowerCase()}
                </span>
              ))}
            </div>
            <h2 id="drawer-title" style={{ margin: 0, fontSize: '2rem' }}>
              {organ.name}
            </h2>
            <p className="muted" style={{ margin: 0, fontStyle: 'italic' }}>
              {organ.latin}
            </p>
          </div>
          <button ref={closeRef} className="drawer-close" onClick={onClose} aria-label="Zamknij">
            ×
          </button>
        </div>

        {!organ.reviewed && <ReviewNote compact />}

        <section>
          <h4>Co to jest</h4>
          <p>{organ.what}</p>
        </section>

        <section>
          <h4>Co robi</h4>
          <ul>
            {organ.does.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </section>

        <section>
          <p className="fact">💡 {organ.fact}</p>
        </section>

        <section>
          <h4>Z czym współpracuje</h4>
          <ul className="connections">
            {organ.connections.map((c) => {
              const other = getOrgan(c.slug);
              if (!other) return null;
              return (
                <li key={c.slug}>
                  <button type="button" onClick={() => onSelect(c.slug)}>
                    <OrganIcon slug={c.slug} />
                    <span>
                      <strong>{other.name}</strong>
                      <small>{c.why}</small>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section>
          <h4>Jak o to dbać</h4>
          <ul>
            {organ.care.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section className="redflag-box">
          <h4>Nie czekaj – dzwoń na 112 lub jedź na SOR</h4>
          <ul>
            {organ.trouble.redFlags.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>

        <section>
          <h4>🩺 Do kogo z tym?</h4>
          <p style={{ marginBottom: '0.6rem' }}>{organ.trouble.firstStep}</p>
          <div className="specialists">
            {organ.trouble.specialists.map((name) => {
              const sp = getSpecialist(name);
              return sp ? (
                <Link key={name} className="chip" href={`/specjalisci/${sp.slug}`}>
                  {name}
                </Link>
              ) : (
                <span key={name} className="chip">
                  {name}
                </span>
              );
            })}
          </div>
          {organSymptoms.length > 0 && (
            <ul style={{ marginTop: '0.8rem' }}>
              {organSymptoms.map((s) => (
                <li key={s.slug}>
                  <Link href={`/do-kogo/${s.slug}`}>{s.name} – do kogo iść?</Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="drawer-actions">
          <Link className="btn btn-primary" href={`/atlas/${organ.slug}`}>
            📖 Jak to działa – całość
          </Link>
          <Link className="btn btn-ghost" href={`/atlas/${organ.slug}#cos-mi-dolega`}>
            🩺 Coś mi dolega
          </Link>
        </div>
      </div>
    </>
  );
}
