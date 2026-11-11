'use client';

import Link from 'next/link';
import { useState } from 'react';
import { spiroExposures, spiroSymptoms } from '@/lib/content/smoking';

// „Czy powinienem zrobić spirometrię?” – nie stawia diagnozy, tylko podpowiada,
// czy warto porozmawiać z lekarzem o badaniu.

type Smoking = 'nigdy' | 'w przeszłości' | 'obecnie';
type Outcome = 'diagnosed' | 'symptoms' | 'risk' | 'none';

function packYears(perDay: string, years: string): number | null {
  const p = Number(perDay.replace(',', '.'));
  const y = Number(years.replace(',', '.'));
  if (!p || !y || p < 0 || y < 0) return null;
  return Math.round((p / 20) * y * 10) / 10;
}

export default function SpiroCheck() {
  const [age40, setAge40] = useState<boolean | null>(null);
  const [smoking, setSmoking] = useState<Smoking>('nigdy');
  const [perDay, setPerDay] = useState('');
  const [years, setYears] = useState('');
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [exposures, setExposures] = useState<string[]>([]);
  const [diagnosed, setDiagnosed] = useState(false);
  const [outcome, setOutcome] = useState<Outcome | null>(null);

  const py = smoking !== 'nigdy' ? packYears(perDay, years) : null;

  const toggle = (list: string[], setList: (v: string[]) => void, v: string) =>
    setList(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const evaluate = () => {
    if (diagnosed) return setOutcome('diagnosed');
    if (symptoms.length > 0) return setOutcome('symptoms');
    const heavySmoker = py !== null && py >= 10;
    if (age40 && (heavySmoker || exposures.length > 0)) return setOutcome('risk');
    return setOutcome('none');
  };

  const reset = () => {
    setOutcome(null);
  };

  if (outcome) {
    const content = {
      diagnosed: {
        color: 'var(--accent)',
        title: 'Spirometria kontrolna – według zaleceń lekarza',
        text: 'Przy rozpoznanej astmie lub POChP spirometrię powtarza się, by ocenić przebieg choroby i skuteczność leczenia. Jak często – ustala lekarz prowadzący.',
      },
      symptoms: {
        color: 'var(--orange)',
        title: 'Porozmawiaj z lekarzem o spirometrii',
        text: 'Objawy, które zaznaczyłeś(-aś), warto wyjaśnić. Spirometria to proste, bezbolesne badanie, które pokazuje, czy oskrzela nie są zwężone. Zacznij od lekarza rodzinnego – skieruje Cię na badanie lub do pulmonologa.',
      },
      risk: {
        color: 'var(--yellow)',
        title: 'Warto rozważyć spirometrię',
        text: 'Nie masz objawów, ale wiek po 40. roku życia razem z paleniem lub narażeniem na dym i pyły to czynniki ryzyka chorób płuc. Choroby takie jak POChP długo rozwijają się bez objawów – zapytaj lekarza rodzinnego o spirometrię.',
      },
      none: {
        color: 'var(--green)',
        title: 'Na razie brak wyraźnych powodów do badania',
        text: 'Na podstawie odpowiedzi nie widać szczególnych wskazań. Wróć do testu, jeśli pojawi się przewlekły kaszel, duszność przy wysiłku lub świszczący oddech.',
      },
    }[outcome];

    return (
      <div className="kompas-result" aria-live="polite">
        <div className="kompas-result-head" style={{ background: content.color }}>
          <small>Wynik</small>
          <h2>{content.title}</h2>
        </div>
        <div className="kompas-result-body">
          <p style={{ margin: 0 }}>{content.text}</p>
          {py !== null && (
            <p className="pack-years" style={{ margin: 0 }}>
              Twoja historia palenia to ok. <strong>{py} paczkolat</strong>. Podaj tę liczbę lekarzowi – pulmonolodzy
              często o nią pytają.
            </p>
          )}
          {smoking === 'obecnie' && (
            <p style={{ margin: 0 }}>
              <strong>Najważniejszy krok dla płuc to rzucenie palenia.</strong> Poniżej znajdziesz licznik postępów i
              miejsca, gdzie można dostać bezpłatną pomoc.
            </p>
          )}
          <div className="kompas-actions">
            <Link className="btn btn-primary" href="/z-gabinetu/spirometria-jak-sie-przygotowac">
              Jak przygotować się do spirometrii
            </Link>
            <Link className="btn btn-ghost" href="/teczka">
              Przygotuj Teczkę na wizytę
            </Link>
            <button type="button" className="btn btn-ghost" onClick={reset}>
              ← Zmień odpowiedzi
            </button>
          </div>
          <p className="muted" style={{ fontSize: '0.88rem', margin: 0 }}>
            Test nie stawia diagnozy. Przy duszności w spoczynku, bólu w klatce piersiowej lub krwiopluciu nie czekaj –
            sprawdź w <Link href="/kompas?sytuacja=dusznosc">Kompasie</Link>, co zrobić.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      className="card form-grid"
      onSubmit={(e) => {
        e.preventDefault();
        evaluate();
      }}
    >
      <fieldset className="field">
        <legend>Ile masz lat?</legend>
        <div className="checks">
          <label className="check">
            <input type="radio" name="age" checked={age40 === false} onChange={() => setAge40(false)} /> poniżej 40
          </label>
          <label className="check">
            <input type="radio" name="age" checked={age40 === true} onChange={() => setAge40(true)} /> 40 lub więcej
          </label>
        </div>
      </fieldset>

      <fieldset className="field">
        <legend>Czy palisz papierosy?</legend>
        <div className="checks">
          {(['nigdy', 'w przeszłości', 'obecnie'] as Smoking[]).map((s) => (
            <label key={s} className="check">
              <input type="radio" name="spiro-smoking" checked={smoking === s} onChange={() => setSmoking(s)} />{' '}
              {s === 'nigdy' ? 'nigdy nie paliłem(-am)' : s === 'obecnie' ? 'tak, palę' : 'paliłem(-am) w przeszłości'}
            </label>
          ))}
        </div>
      </fieldset>

      {smoking !== 'nigdy' && (
        <div className="form-row-2">
          <div className="field">
            <label htmlFor="sp-perday">Ile papierosów dziennie (średnio)?</label>
            <input id="sp-perday" type="number" min={0} value={perDay} onChange={(e) => setPerDay(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="sp-years">Przez ile lat?</label>
            <input id="sp-years" type="number" min={0} value={years} onChange={(e) => setYears(e.target.value)} />
          </div>
        </div>
      )}

      <fieldset className="field">
        <legend>Zaznacz, co dotyczy Ciebie</legend>
        <div className="form-grid" style={{ gap: '0.45rem' }}>
          {spiroSymptoms.map((s) => (
            <label key={s} className="check-row">
              <input type="checkbox" checked={symptoms.includes(s)} onChange={() => toggle(symptoms, setSymptoms, s)} />
              <span>{s}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="field">
        <legend>Narażenie na dym i pyły</legend>
        <div className="form-grid" style={{ gap: '0.45rem' }}>
          {spiroExposures.map((s) => (
            <label key={s} className="check-row">
              <input type="checkbox" checked={exposures.includes(s)} onChange={() => toggle(exposures, setExposures, s)} />
              <span>{s}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="check-row">
        <input type="checkbox" checked={diagnosed} onChange={() => setDiagnosed((v) => !v)} />
        <span>mam już rozpoznaną astmę lub POChP</span>
      </label>

      <div>
        <button type="submit" className="btn btn-primary" disabled={age40 === null}>
          Sprawdź
        </button>
        {age40 === null && (
          <span className="muted" style={{ fontSize: '0.88rem', marginLeft: '0.8rem' }}>
            Zaznacz wiek, aby zobaczyć wynik.
          </span>
        )}
      </div>
    </form>
  );
}
