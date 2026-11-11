'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

// „Przeczytaj mi” – czyta treść strony na głos (Web Speech API, głos z systemu użytkownika).
// Czyta tylko widoczne nagłówki, akapity i listy z elementu o podanym id.
// Elementy oznaczone data-noread są pomijane.

const SELECTOR = 'h1, h2, h3, h4, p, li, dt, dd, blockquote, figcaption, [data-read-text]';
// pomijamy nawigację, okruszki i karty z przyciskami w bocznej kolumnie
const SKIP = '[data-noread], nav, .breadcrumbs, aside .card, .post-card, button';

function collectText(root: HTMLElement): string[] {
  const out: string[] = [];
  root.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
    if (el.closest(SKIP)) return;
    if (el.getClientRects().length === 0) return; // ukryte (np. nieaktywna zakładka)
    if (!el.dataset.readText && el.querySelector(SELECTOR)) return; // przeczytamy elementy w środku
    if (el.parentElement?.closest('[data-read-text]')) return;
    const t = (el.dataset.readText ?? el.innerText).replace(/\s+/g, ' ').trim();
    if (t) out.push(/[.!?…:]$/.test(t) ? t : `${t}.`);
  });
  return out;
}

function toChunks(parts: string[], max = 220): string[] {
  const chunks: string[] = [];
  for (const part of parts) {
    // bez „lookbehind” w wyrażeniu regularnym – starsze Safari na iPhone'ach go nie obsługuje
    const sentences = part.match(/[^.!?…]+[.!?…]*/g) ?? [part];
    let buf = '';
    for (const s of sentences) {
      if ((buf + ' ' + s).trim().length > max && buf) {
        chunks.push(buf.trim());
        buf = s.trim();
      } else {
        buf = `${buf} ${s}`;
      }
    }
    if (buf.trim()) chunks.push(buf.trim());
  }
  return chunks;
}

export default function ReadAloud({ targetId }: { targetId: string }) {
  const [supported, setSupported] = useState(false);
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [rate, setRate] = useState(0.95);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      return;
    }
    setSupported(true);
    const synth = window.speechSynthesis;
    const pickVoice = () => {
      const voices = synth.getVoices();
      voiceRef.current =
        voices.find((v) => v.lang.toLowerCase() === 'pl-pl') ?? voices.find((v) => v.lang.toLowerCase().startsWith('pl')) ?? null;
    };
    pickVoice();
    synth.addEventListener('voiceschanged', pickVoice);
    return () => {
      synth.removeEventListener('voiceschanged', pickVoice);
      synth.cancel();
    };
  }, []);

  const speak = useCallback(() => {
    const root = document.getElementById(targetId);
    if (!root) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const chunks = toChunks(collectText(root));
    if (chunks.length === 0) return;
    chunks.forEach((text, i) => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'pl-PL';
      u.rate = rate;
      if (voiceRef.current) u.voice = voiceRef.current;
      if (i === chunks.length - 1) u.onend = () => setStatus('idle');
      u.onerror = () => setStatus('idle');
      synth.speak(u);
    });
    setStatus('playing');
  }, [targetId, rate]);

  const pause = () => {
    window.speechSynthesis.pause();
    setStatus('paused');
  };

  const resume = () => {
    window.speechSynthesis.resume();
    setStatus('playing');
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setStatus('idle');
  };

  if (!supported) return null;

  return (
    <div className="read-aloud" data-noread role="group" aria-label="Czytanie na głos">
      {status === 'idle' && (
        <button type="button" className="btn btn-ghost read-btn" onClick={speak}>
          🔊 Przeczytaj mi
        </button>
      )}
      {status === 'playing' && (
        <button type="button" className="btn btn-ghost read-btn" onClick={pause}>
          ⏸ Pauza
        </button>
      )}
      {status === 'paused' && (
        <button type="button" className="btn btn-ghost read-btn" onClick={resume}>
          ▶ Czytaj dalej
        </button>
      )}
      {status !== 'idle' && (
        <button type="button" className="btn btn-ghost read-btn" onClick={stop}>
          ⏹ Zatrzymaj
        </button>
      )}
      <label className="read-rate">
        <span className="sr-only">Tempo czytania</span>
        <select value={rate} onChange={(e) => setRate(Number(e.target.value))} disabled={status !== 'idle'}>
          <option value={0.8}>wolno</option>
          <option value={0.95}>normalnie</option>
          <option value={1.15}>szybciej</option>
        </select>
      </label>
    </div>
  );
}
