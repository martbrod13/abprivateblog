'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { AidScenario } from '@/lib/content/firstaid';
import CprMetronome from './CprMetronome';

// Tryb awaryjny: jeden duży krok na ekranie, stały przycisk 112,
// opcjonalne czytanie kroków na głos i ekran, który nie gaśnie.

interface WakeLockSentinelLike {
  release: () => Promise<void>;
}

export default function EmergencyMode({ aid }: { aid: AidScenario }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [voice, setVoice] = useState(true);
  const wakeRef = useRef<WakeLockSentinelLike | null>(null);

  const say = useCallback(
    (text: string) => {
      if (!voice || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'pl-PL';
        u.rate = 1;
        window.speechSynthesis.speak(u);
      } catch {
        /* ignorujemy */
      }
    },
    [voice],
  );

  useEffect(() => {
    if (!open) return;
    const s = aid.steps[step];
    say(`Krok ${step + 1}. ${s.title}. ${s.detail}`);
  }, [open, step, aid, say]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // ekran nie gaśnie w trakcie udzielania pomocy (tam, gdzie przeglądarka to obsługuje)
    const nav = navigator as Navigator & { wakeLock?: { request: (t: 'screen') => Promise<WakeLockSentinelLike> } };
    nav.wakeLock
      ?.request('screen')
      .then((w) => {
        wakeRef.current = w;
      })
      .catch(() => undefined);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'ArrowRight') setStep((x) => Math.min(aid.steps.length - 1, x + 1));
      if (e.key === 'ArrowLeft') setStep((x) => Math.max(0, x - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      wakeRef.current?.release().catch(() => undefined);
      wakeRef.current = null;
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, [open, aid.steps.length]);

  const s = aid.steps[step];
  const last = step === aid.steps.length - 1;

  return (
    <>
      <button
        type="button"
        className="btn btn-primary emergency-start"
        style={{ background: aid.color }}
        onClick={() => {
          setStep(0);
          setOpen(true);
        }}
      >
        🚨 Tryb awaryjny – prowadź mnie krok po kroku
      </button>

      {open && (
        <div className="emergency-overlay" role="dialog" aria-modal="true" aria-label={`Tryb awaryjny: ${aid.title}`}>
          <div className="emergency-top">
            <a className="emergency-112" href="tel:112">
              📞 112
            </a>
            <span className="emergency-title">
              {aid.icon} {aid.title}
            </span>
            <button type="button" className="emergency-close" onClick={() => setOpen(false)} aria-label="Zamknij tryb awaryjny">
              ×
            </button>
          </div>

          <div className="emergency-body" aria-live="assertive">
            <div className="emergency-progress" aria-hidden="true">
              {aid.steps.map((_, i) => (
                <span key={i} className={i <= step ? 'done' : ''} />
              ))}
            </div>
            <p className="emergency-count">
              Krok {step + 1} z {aid.steps.length}
            </p>
            <div className="emergency-icon" aria-hidden="true">
              {s.icon}
            </div>
            <h2>{s.title}</h2>
            <p className="emergency-detail">{s.detail}</p>
            {aid.metronome && /uciśnię|Nie przerywaj/.test(s.title) && (
              <div style={{ marginTop: '1rem' }}>
                <CprMetronome compressions={aid.slug === 'dziecko-nie-oddycha' ? 15 : 30} />
              </div>
            )}
          </div>

          <div className="emergency-nav">
            <button type="button" className="btn btn-light" onClick={() => setStep((x) => Math.max(0, x - 1))} disabled={step === 0}>
              ← Wstecz
            </button>
            <label className="emergency-voice">
              <input type="checkbox" checked={voice} onChange={(e) => setVoice(e.target.checked)} /> czytaj na głos
            </label>
            {last ? (
              <button type="button" className="btn btn-primary" onClick={() => setOpen(false)}>
                Zakończ
              </button>
            ) : (
              <button type="button" className="btn btn-primary emergency-next" onClick={() => setStep((x) => x + 1)}>
                Dalej →
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
