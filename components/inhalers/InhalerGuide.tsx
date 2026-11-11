'use client';

import { useEffect, useRef, useState } from 'react';
import { inhalers, generalTips } from '@/lib/content/inhalers';
import type { BreathStyle, Inhaler } from '@/lib/content/inhalers';
import InhalerIcon from './InhalerIcon';
import ReviewNote from '@/components/ReviewNote';

// ---------- wzorzec wdechu ----------

function BreathPattern({ style }: { style: BreathStyle }) {
  // oś x: czas 0–5 s, oś y: siła przepływu powietrza
  const path =
    style === 'slow'
      ? 'M10 90 C 30 60, 50 52, 80 50 S 180 50, 210 52 S 250 80, 270 90'
      : 'M10 90 C 18 30, 30 14, 50 16 S 90 40, 130 66 S 200 88, 270 90';
  return (
    <figure className="breath-pattern">
      <svg viewBox="0 0 280 110" role="img" aria-label={style === 'slow' ? 'Wdech powolny i równy' : 'Wdech mocny i szybki od początku'}>
        <line x1="10" y1="90" x2="272" y2="90" stroke="#d7cbb8" strokeWidth="1.5" />
        <line x1="10" y1="90" x2="10" y2="8" stroke="#d7cbb8" strokeWidth="1.5" />
        <path id={`bp-${style}`} d={path} fill="none" stroke={style === 'slow' ? '#5aa2c8' : '#d9731f'} strokeWidth="4" strokeLinecap="round" />
        <circle r="6" fill={style === 'slow' ? '#5aa2c8' : '#d9731f'}>
          <animateMotion dur={style === 'slow' ? '4.5s' : '2.5s'} repeatCount="indefinite" rotate="auto">
            <mpath href={`#bp-${style}`} />
          </animateMotion>
        </circle>
        <text x="272" y="104" textAnchor="end" fontSize="10" fill="#5f6d72">
          czas →
        </text>
        <text x="14" y="12" fontSize="10" fill="#5f6d72">
          siła wdechu
        </text>
      </svg>
      <figcaption>
        <strong>{style === 'slow' ? 'Powoli i głęboko' : 'Mocno i szybko od pierwszej chwili'}</strong>
        <span>{style === 'slow' ? 'Równy wdech przez ok. 3–5 sekund' : 'Zdecydowany start, potem jak najgłębiej'}</span>
      </figcaption>
    </figure>
  );
}

// ---------- ćwiczenie powolnego wdechu (przytrzymaj przycisk) ----------

function SlowBreathPractice() {
  const [holding, setHolding] = useState(false);
  const [duration, setDuration] = useState<number | null>(null);
  const [live, setLive] = useState(0);
  const startRef = useRef(0);
  const rafRef = useRef(0);

  useEffect(() => {
    if (!holding) return;
    const tick = () => {
      setLive((performance.now() - startRef.current) / 1000);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [holding]);

  const down = () => {
    startRef.current = performance.now();
    setLive(0);
    setDuration(null);
    setHolding(true);
  };
  const up = () => {
    if (!holding) return;
    setHolding(false);
    setDuration((performance.now() - startRef.current) / 1000);
  };

  const value = holding ? live : duration ?? 0;
  const pct = Math.min(100, (value / 6) * 100);
  let feedback = 'Przytrzymaj przycisk przez cały czas trwania wdechu.';
  if (duration !== null) {
    if (duration < 2.5) feedback = `${duration.toFixed(1)} s – za szybko. Spróbuj wdychać wolniej, przez ok. 3–5 sekund.`;
    else if (duration <= 6) feedback = `${duration.toFixed(1)} s – świetnie! Taki powolny wdech pomaga lekowi dotrzeć do oskrzeli.`;
    else feedback = `${duration.toFixed(1)} s – bardzo długo. Wystarczy ok. 3–5 sekund.`;
  }

  return (
    <div className="card practice">
      <h3 style={{ fontSize: '1.15rem' }}>Przećwicz tempo wdechu</h3>
      <p className="muted" style={{ fontSize: '0.92rem' }}>
        Weź powolny wdech i trzymaj przycisk wciśnięty, dopóki wdychasz.
      </p>
      <div className="practice-bar" aria-hidden="true">
        <span className="practice-zone" />
        <span className="practice-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="practice-scale" aria-hidden="true">
        <span>0 s</span>
        <span>3–5 s</span>
        <span>6 s</span>
      </div>
      <button
        type="button"
        className={`btn btn-primary practice-btn ${holding ? 'is-holding' : ''}`}
        onPointerDown={down}
        onPointerUp={up}
        onPointerLeave={up}
        onKeyDown={(e) => {
          if ((e.key === ' ' || e.key === 'Enter') && !holding) {
            e.preventDefault();
            down();
          }
        }}
        onKeyUp={(e) => {
          if (e.key === ' ' || e.key === 'Enter') up();
        }}
      >
        {holding ? `Wdech… ${live.toFixed(1)} s` : 'Przytrzymaj podczas wdechu'}
      </button>
      <p className="practice-feedback" aria-live="polite">
        {feedback}
      </p>
    </div>
  );
}

// ---------- przewodnik dla wybranego inhalatora ----------

function Guide({ inhaler, onBack }: { inhaler: Inhaler; onBack: () => void }) {
  const [mode, setMode] = useState<'steps' | 'check'>('steps');
  const [step, setStep] = useState(0);
  const [checked, setChecked] = useState<boolean[]>(() => inhaler.steps.map(() => false));
  const [showResult, setShowResult] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const s = inhaler.steps[step];
  const missed = inhaler.steps.filter((_, i) => !checked[i]);

  return (
    <div ref={topRef} style={{ scrollMarginTop: '110px' }}>
      <div className="guide-head">
        <div className="guide-head-icon">
          <InhalerIcon id={inhaler.id} />
        </div>
        <div style={{ flex: 1 }}>
          <button type="button" className="link-btn" onClick={onBack}>
            ← Wybierz inny inhalator
          </button>
          <h2 style={{ margin: '0.2rem 0' }}>{inhaler.name}</h2>
          <p className="muted" style={{ margin: 0 }}>
            {inhaler.short} {inhaler.examples ? `(${inhaler.examples})` : ''}
          </p>
        </div>
      </div>

      <div className="mode-tabs" role="tablist" aria-label="Tryb">
        <button type="button" role="tab" aria-selected={mode === 'steps'} onClick={() => setMode('steps')}>
          👣 Krok po kroku
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'check'}
          onClick={() => {
            setMode('check');
            setShowResult(false);
          }}
        >
          ✅ Sprawdź swoją technikę
        </button>
      </div>

      <div className="guide-layout">
        <div>
          {mode === 'steps' ? (
            <>
              <div className="step-card" aria-live="polite">
                <div className="step-top">
                  <span className="step-num">
                    Krok {step + 1} z {inhaler.steps.length}
                  </span>
                  <span className="step-icon" aria-hidden="true">
                    {s.icon}
                  </span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.detail}</p>
                {s.mistake && (
                  <div className="mistake">
                    <strong>Częsty błąd:</strong> {s.mistake}
                  </div>
                )}
              </div>
              <div className="step-dots" aria-hidden="true">
                {inhaler.steps.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    tabIndex={-1}
                    className={i === step ? 'is-active' : i < step ? 'is-done' : ''}
                    onClick={() => setStep(i)}
                  />
                ))}
              </div>
              <div className="tag-row" style={{ gap: '0.6rem', marginTop: '1rem' }}>
                <button type="button" className="btn btn-ghost" disabled={step === 0} onClick={() => setStep((x) => Math.max(0, x - 1))}>
                  ← Wstecz
                </button>
                {step < inhaler.steps.length - 1 ? (
                  <button type="button" className="btn btn-primary" onClick={() => setStep((x) => x + 1)}>
                    Dalej →
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      setMode('check');
                      setShowResult(false);
                    }}
                  >
                    Sprawdź swoją technikę →
                  </button>
                )}
              </div>

              <details className="deep">
                <summary>Wszystkie kroki na jednej liście</summary>
                <div>
                  <ol className="all-steps">
                    {inhaler.steps.map((x) => (
                      <li key={x.title}>
                        <strong>{x.title}</strong>
                        <span>{x.detail}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </details>
            </>
          ) : (
            <div className="card">
              <h3 style={{ fontSize: '1.3rem' }}>Zaznacz, co robisz za każdym razem</h3>
              <p className="muted" style={{ fontSize: '0.92rem' }}>
                Weź inhalator do ręki (bez przyjmowania dawki) i przejdź przez kolejne kroki. Bądź szczery – to tylko dla
                Ciebie.
              </p>
              <ul className="check-list">
                {inhaler.steps.map((x, i) => (
                  <li key={x.title}>
                    <label className="check-row">
                      <input
                        type="checkbox"
                        checked={checked[i]}
                        onChange={() => setChecked((c) => c.map((v, j) => (j === i ? !v : v)))}
                      />
                      <span>{x.title}</span>
                    </label>
                  </li>
                ))}
              </ul>
              <button type="button" className="btn btn-primary" onClick={() => setShowResult(true)}>
                Pokaż wynik
              </button>

              {showResult && (
                <div className="check-result" aria-live="polite">
                  {missed.length === 0 ? (
                    <p>
                      <strong>Świetnie!</strong> Robisz wszystkie kroki. Mimo to raz na jakiś czas pokaż technikę lekarzowi lub
                      farmaceucie.
                    </p>
                  ) : (
                    <>
                      <p>
                        <strong>
                          {inhaler.steps.length - missed.length} z {inhaler.steps.length} kroków.
                        </strong>{' '}
                        Zwróć uwagę na:
                      </p>
                      <ul>
                        {missed.map((x) => (
                          <li key={x.title}>
                            <strong>{x.title}</strong>
                            {x.mistake ? ` – ${x.mistake}` : ''}
                          </li>
                        ))}
                      </ul>
                      <p className="muted" style={{ marginBottom: 0 }}>
                        Pokaż tę listę na najbliższej wizycie albo w aptece – razem łatwiej poprawić technikę.
                      </p>
                    </>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        <aside className="guide-aside">
          <div className="card">
            <h3 style={{ fontSize: '1.1rem' }}>Jak wdychać</h3>
            <BreathPattern style={inhaler.breath} />
            <p className="muted" style={{ fontSize: '0.92rem', margin: 0 }}>
              {inhaler.breathNote}
            </p>
          </div>
          {inhaler.breath === 'slow' && <SlowBreathPractice />}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem' }}>Jak go rozpoznać</h3>
            <p className="muted" style={{ fontSize: '0.92rem', margin: 0 }}>
              {inhaler.recognize}
            </p>
          </div>
        </aside>
      </div>
      {!inhaler.reviewed && <ReviewNote compact />}
    </div>
  );
}

// ---------- główny komponent ----------

export default function InhalerGuide() {
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('typ');
    if (id && inhalers.some((i) => i.id === id)) setSelected(id);
  }, []);

  const choose = (id: string | null) => {
    setSelected(id);
    window.history.replaceState(null, '', id ? `/inhalatory?typ=${id}` : '/inhalatory');
  };

  const inhaler = inhalers.find((i) => i.id === selected);

  if (inhaler) return <Guide key={inhaler.id} inhaler={inhaler} onBack={() => choose(null)} />;

  return (
    <div>
      <h2 style={{ fontSize: '1.5rem' }}>Jaki masz inhalator?</h2>
      <div className="inhaler-grid">
        {inhalers.map((i) => (
          <button key={i.id} type="button" className="inhaler-card" onClick={() => choose(i.id)}>
            <InhalerIcon id={i.id} />
            <strong>{i.name}</strong>
            <span>{i.recognize}</span>
            {i.examples && <small>{i.examples}</small>}
            <em className={`breath-chip breath-${i.breath}`}>{i.breath === 'slow' ? 'wdech powolny' : 'wdech mocny'}</em>
          </button>
        ))}
      </div>
      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h3 style={{ fontSize: '1.15rem' }}>Niezależnie od typu inhalatora</h3>
        <ul style={{ paddingLeft: '1.2rem', marginBottom: 0 }}>
          {generalTips.map((t) => (
            <li key={t} className="muted">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
