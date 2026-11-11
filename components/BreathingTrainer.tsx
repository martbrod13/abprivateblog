'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { exercises } from '@/lib/content/breathing';
import type { BreathExercise } from '@/lib/content/breathing';
import ReviewNote from './ReviewNote';

const RING = 2 * Math.PI * 46; // obwód pierścienia postępu (r = 46 w viewBox 100)

function ease(p: number) {
  return 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, p)));
}

function phaseAt(ex: BreathExercise, elapsed: number) {
  const cycle = ex.phases.reduce((s, p) => s + p.seconds, 0);
  let t = elapsed % cycle;
  for (let i = 0; i < ex.phases.length; i++) {
    const ph = ex.phases[i];
    if (t < ph.seconds) return { index: i, phase: ph, progress: t / ph.seconds, left: ph.seconds - t, cycle };
    t -= ph.seconds;
  }
  const last = ex.phases[ex.phases.length - 1];
  return { index: ex.phases.length - 1, phase: last, progress: 1, left: 0, cycle };
}

export default function BreathingTrainer() {
  const [exId, setExId] = useState(exercises[0].id);
  const [minutes, setMinutes] = useState(3);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(exercises[0].phases[0].seconds);
  const [cycles, setCycles] = useState(0);
  const [sound, setSound] = useState(false);
  const [vibrate, setVibrate] = useState(true);

  const lungsRef = useRef<SVGGElement>(null);
  const glowRef = useRef<SVGCircleElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const elapsedRef = useRef(0);
  const lastTsRef = useRef<number | null>(null);
  const rafRef = useRef(0);
  const audioRef = useRef<AudioContext | null>(null);
  const lastPhaseRef = useRef(-1);

  const ex = exercises.find((e) => e.id === exId) ?? exercises[0];
  const total = minutes * 60;

  const draw = useCallback(
    (elapsed: number) => {
      const { index, phase, progress, left, cycle } = phaseAt(ex, elapsed);
      const b = phase.kind === 'in' ? ease(progress) : 1 - ease(progress);
      const scale = 0.78 + b * 0.3;
      lungsRef.current?.setAttribute('transform', `translate(50 52) scale(${scale.toFixed(4)}) translate(-50 -52)`);
      glowRef.current?.setAttribute('r', (30 + b * 14).toFixed(2));
      glowRef.current?.setAttribute('opacity', (0.15 + b * 0.25).toFixed(3));
      ringRef.current?.setAttribute('stroke-dashoffset', (RING * (1 - progress)).toFixed(2));
      ringRef.current?.setAttribute('stroke', phase.kind === 'in' ? '#8fd3c9' : '#f2c48d');
      return { index, left, cycle };
    },
    [ex],
  );

  const cue = useCallback(
    (kind: 'in' | 'out') => {
      if (vibrate && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        try {
          navigator.vibrate(kind === 'in' ? 40 : [20, 60, 20]);
        } catch {
          /* ignorujemy */
        }
      }
      if (sound) {
        try {
          const Ctx = window.AudioContext;
          if (!audioRef.current && Ctx) audioRef.current = new Ctx();
          const ctx = audioRef.current;
          if (!ctx) return;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = kind === 'in' ? 528 : 396;
          gain.gain.setValueAtTime(0.0001, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
          osc.connect(gain).connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.65);
        } catch {
          /* ignorujemy */
        }
      }
    },
    [sound, vibrate],
  );

  // pętla animacji
  useEffect(() => {
    if (!running) {
      lastTsRef.current = null;
      return;
    }
    const loop = (ts: number) => {
      if (lastTsRef.current !== null) elapsedRef.current += (ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;
      const elapsed = elapsedRef.current;

      if (elapsed >= total) {
        setRunning(false);
        setFinished(true);
        draw(0);
        return;
      }

      const { index, left, cycle } = draw(elapsed);
      if (index !== lastPhaseRef.current) {
        lastPhaseRef.current = index;
        setPhaseIdx(index);
        cue(ex.phases[index].kind);
      }
      setSecondsLeft(Math.ceil(left));
      setCycles(Math.floor(elapsed / cycle));
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [running, total, draw, cue, ex]);

  // reset przy zmianie ćwiczenia
  useEffect(() => {
    setRunning(false);
    setFinished(false);
    elapsedRef.current = 0;
    lastPhaseRef.current = -1;
    setPhaseIdx(0);
    setCycles(0);
    setSecondsLeft(ex.phases[0].seconds);
    draw(0);
  }, [exId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    return () => {
      audioRef.current?.close().catch(() => undefined);
    };
  }, []);

  const start = () => {
    if (finished) {
      elapsedRef.current = 0;
      lastPhaseRef.current = -1;
      setCycles(0);
      setFinished(false);
    }
    if (sound && audioRef.current?.state === 'suspended') audioRef.current.resume().catch(() => undefined);
    setRunning(true);
  };

  const reset = () => {
    setRunning(false);
    setFinished(false);
    elapsedRef.current = 0;
    lastPhaseRef.current = -1;
    setPhaseIdx(0);
    setCycles(0);
    setSecondsLeft(ex.phases[0].seconds);
    draw(0);
  };

  const phase = ex.phases[phaseIdx] ?? ex.phases[0];
  const remaining = Math.max(0, Math.ceil(total - elapsedRef.current));
  const mm = Math.floor(remaining / 60);
  const ss = String(remaining % 60).padStart(2, '0');

  return (
    <div className="breath-layout">
      <div>
        <div className="breath-stage">
          <span className="breath-count">
            {running || elapsedRef.current > 0 ? `${mm}:${ss} · oddechy: ${cycles}` : `${minutes} min`}
          </span>
          <svg className="breath-svg" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.6" />
            <circle
              ref={ringRef}
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="#8fd3c9"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray={RING}
              strokeDashoffset={RING}
              transform="rotate(-90 50 50)"
            />
            <circle ref={glowRef} cx="50" cy="52" r="30" fill="#8fd3c9" opacity="0.15" />
            <g ref={lungsRef} transform="translate(50 52) scale(0.78) translate(-50 -52)">
              <path d="M50 22v14M50 36l-6 6M50 36l6 6" stroke="#cfe9f3" strokeWidth="2.4" strokeLinecap="round" fill="none" />
              <path d="M46 38c-8-3-16 3-20 14-4 12-3 22 4 24 7 2 13-2 16-9V38z" fill="#7fb8d6" />
              <path d="M54 38c8-3 16 3 20 14 4 12 3 22-4 24-7 2-13-2-16-9V38z" fill="#6aa7c9" />
              <path d="M34 52c-2 4-3 8-3 12M66 52c2 4 3 8 3 12" stroke="#fff" strokeWidth="1" opacity=".5" fill="none" strokeLinecap="round" />
            </g>
          </svg>
          <div className="breath-label" aria-live="polite">
            {finished ? (
              <>
                <strong>Gotowe 🌿</strong>
                <span>Wykonano {cycles} oddechów</span>
              </>
            ) : (
              <>
                <strong>
                  {phase.label}
                  {running ? ` · ${secondsLeft}` : ''}
                </strong>
                <span>{running ? phase.sub : 'Naciśnij „Start” i oddychaj w rytmie płuc'}</span>
              </>
            )}
          </div>
        </div>

        <div className="breath-controls">
          {running ? (
            <button type="button" className="btn btn-primary" onClick={() => setRunning(false)}>
              ⏸ Pauza
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={start}>
              ▶ {finished ? 'Jeszcze raz' : elapsedRef.current > 0 ? 'Wznów' : 'Start'}
            </button>
          )}
          <button type="button" className="btn btn-ghost" onClick={reset}>
            Od nowa
          </button>
          <select
            aria-label="Czas ćwiczenia"
            value={minutes}
            onChange={(e) => {
              setMinutes(Number(e.target.value));
              reset();
            }}
          >
            <option value={1}>1 minuta</option>
            <option value={3}>3 minuty</option>
            <option value={5}>5 minut</option>
            <option value={10}>10 minut</option>
          </select>
          <label className="check">
            <input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} /> dźwięk
          </label>
          <label className="check">
            <input type="checkbox" checked={vibrate} onChange={(e) => setVibrate(e.target.checked)} /> wibracje
          </label>
        </div>
      </div>

      <div>
        <h2 style={{ fontSize: '1.5rem' }}>Wybierz ćwiczenie</h2>
        <div className="breath-options" role="group" aria-label="Ćwiczenie">
          {exercises.map((e) => (
            <button
              key={e.id}
              type="button"
              className="breath-option"
              aria-pressed={e.id === exId}
              onClick={() => setExId(e.id)}
            >
              <strong>{e.name}</strong>
              <span>
                {e.phases.map((p) => `${p.seconds} s ${p.kind === 'in' ? 'wdech' : 'wydech'}`).join(' · ')} — {e.short}
              </span>
            </button>
          ))}
        </div>

        <div className="card" style={{ marginTop: '1.2rem' }}>
          <h3 style={{ fontSize: '1.15rem' }}>Jak to zrobić</h3>
          <p className="muted" style={{ fontSize: '0.92rem' }}>
            {ex.forWhom}
          </p>
          <ol className="breath-steps">
            {ex.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>

        <div className="redflag-box" style={{ marginTop: '1rem' }}>
          <h4>Przerwij ćwiczenie, gdy</h4>
          <ul>
            <li>kręci Ci się w głowie lub mrowią palce – wróć do zwykłego oddechu</li>
            <li>pojawia się ból w klatce piersiowej lub duszność narasta – przy ciężkiej duszności dzwoń na 112</li>
          </ul>
        </div>
        {!ex.reviewed && <ReviewNote compact />}
      </div>
    </div>
  );
}
