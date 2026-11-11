'use client';

import { useEffect, useRef, useState } from 'react';

// Metronom do uciśnięć klatki piersiowej: 110 uciśnięć na minutę (zalecane 100–120).
// Tryb 30:2 (pauza na 2 oddechy) albo same uciśnięcia. Dźwięk i wibracje.

const BPM = 110;
const INTERVAL = 60000 / BPM;
const BREATH_PAUSE = 4000;

export default function CprMetronome({ compressions = 30 }: { compressions?: number }) {
  const [running, setRunning] = useState(false);
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<'press' | 'breath'>('press');
  const [withBreaths, setWithBreaths] = useState(true);
  const [sound, setSound] = useState(true);
  const [pulse, setPulse] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const stateRef = useRef({ count: 0 });
  const soundRef = useRef(sound);
  soundRef.current = sound;

  const click = (accent: boolean) => {
    if (soundRef.current) {
      try {
        if (!audioRef.current) audioRef.current = new window.AudioContext();
        const ctx = audioRef.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.value = accent ? 1200 : 880;
        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      } catch {
        /* ignorujemy */
      }
    }
    try {
      if ('vibrate' in navigator) navigator.vibrate(30);
    } catch {
      /* ignorujemy */
    }
  };

  useEffect(() => {
    if (!running) return;
    let cancelled = false;
    const beat = () => {
      if (cancelled) return;
      const next = stateRef.current.count + 1;
      stateRef.current.count = next;
      setCount(next);
      setPulse(true);
      window.setTimeout(() => setPulse(false), 120);
      click(next === 1);
      if (withBreaths && next >= compressions) {
        timerRef.current = window.setTimeout(() => {
          if (cancelled) return;
          setPhase('breath');
          timerRef.current = window.setTimeout(() => {
            if (cancelled) return;
            stateRef.current.count = 0;
            setCount(0);
            setPhase('press');
            beat();
          }, BREATH_PAUSE);
        }, INTERVAL);
        return;
      }
      if (!withBreaths && next >= compressions) stateRef.current.count = 0;
      timerRef.current = window.setTimeout(beat, INTERVAL);
    };
    beat();
    return () => {
      cancelled = true;
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [running, withBreaths, compressions]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => void audioRef.current?.close().catch(() => undefined), []);

  const toggle = () => {
    if (running) {
      setRunning(false);
      setCount(0);
      setPhase('press');
      stateRef.current.count = 0;
      return;
    }
    if (audioRef.current?.state === 'suspended') audioRef.current.resume().catch(() => undefined);
    stateRef.current.count = 0;
    setPhase('press');
    setRunning(true);
  };

  return (
    <div className="metronome">
      <button
        type="button"
        className={`metro-circle ${pulse ? 'is-pulse' : ''} ${phase === 'breath' ? 'is-breath' : ''}`}
        onClick={toggle}
        aria-label={running ? 'Zatrzymaj metronom' : 'Uruchom metronom'}
      >
        {!running ? (
          <>
            <strong>Start</strong>
            <span>110 / min</span>
          </>
        ) : phase === 'breath' ? (
          <>
            <strong>2 oddechy</strong>
            <span>potem dalej uciskaj</span>
          </>
        ) : (
          <>
            <strong>{count}</strong>
            <span>{withBreaths ? `z ${compressions}` : 'uciskaj'}</span>
          </>
        )}
      </button>
      <div className="metro-controls">
        <label className="check">
          <input type="checkbox" checked={withBreaths} onChange={(e) => setWithBreaths(e.target.checked)} disabled={running} /> z oddechami ({compressions} : 2)
        </label>
        <label className="check">
          <input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} /> dźwięk
        </label>
      </div>
      <p className="muted" style={{ fontSize: '0.9rem', margin: 0 }}>
        Poćwicz na poduszce: dłonie splecione, ręce proste, uciskaj w rytm kliknięć. Tak wygląda tempo, którego potrzebuje
        serce – szybciej, niż się wydaje.
      </p>
    </div>
  );
}
