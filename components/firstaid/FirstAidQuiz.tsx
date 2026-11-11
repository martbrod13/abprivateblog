'use client';

import Link from 'next/link';
import { useState } from 'react';
import { quiz } from '@/lib/content/firstaid';

// Quiz „Co robisz?” – krótkie scenki. Odpowiadanie na pytania utrwala wiedzę
// skuteczniej niż samo czytanie.

export default function FirstAidQuiz() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = quiz[i];

  const pick = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === q.correct) setScore((s) => s + 1);
  };

  const next = () => {
    if (i === quiz.length - 1) {
      setDone(true);
      return;
    }
    setI((x) => x + 1);
    setPicked(null);
  };

  const restart = () => {
    setI(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    const all = score === quiz.length;
    return (
      <div className="card quiz-card" aria-live="polite">
        <p className="eyebrow">Wynik</p>
        <h3 style={{ fontSize: '2rem' }}>
          {score} / {quiz.length}
        </h3>
        <p>
          {all
            ? 'Brawo! Wiesz, co robić. Wróć do quizu za kilka tygodni – powtórki sprawiają, że wiedza zostaje na dłużej.'
            : 'Dobry start! Przejrzyj karty, w których się pomyliłeś, i spróbuj jeszcze raz – za drugim razem zapamiętasz na dłużej.'}
        </p>
        <button type="button" className="btn btn-primary" onClick={restart}>
          Jeszcze raz
        </button>
      </div>
    );
  }

  return (
    <div className="card quiz-card">
      <div className="quiz-top">
        <span className="eyebrow" style={{ margin: 0 }}>
          Scenka {i + 1} z {quiz.length}
        </span>
        <span className="muted" style={{ fontSize: '0.9rem' }}>
          Wynik: {score}
        </span>
      </div>
      <h3 className="quiz-q">{q.q}</h3>
      <div className="quiz-options">
        {q.options.map((o, idx) => {
          const state = picked === null ? '' : idx === q.correct ? 'is-correct' : idx === picked ? 'is-wrong' : 'is-dim';
          return (
            <button key={o} type="button" className={`quiz-option ${state}`} onClick={() => pick(idx)} disabled={picked !== null}>
              {o}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className={`quiz-feedback ${picked === q.correct ? 'ok' : 'bad'}`} aria-live="polite">
          <strong>{picked === q.correct ? '✓ Dobrze!' : '✗ Nie tym razem.'}</strong> {q.explain}{' '}
          <Link href={q.link}>Zobacz kartę →</Link>
        </div>
      )}
      {picked !== null && (
        <button type="button" className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={next}>
          {i === quiz.length - 1 ? 'Pokaż wynik' : 'Następna scenka →'}
        </button>
      )}
    </div>
  );
}
