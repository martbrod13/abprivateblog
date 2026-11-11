'use client';

import { useEffect, useState } from 'react';
import { doctorFullName } from '@/lib/content/doctor';
import { getSymptom } from '@/lib/content/symptoms';
import type { Symptom } from '@/lib/content/symptoms';

// „Teczka na wizytę” – wszystko dzieje się w przeglądarce. Nic nie jest wysyłane na serwer
// ani zapisywane. Po zamknięciu karty dane znikają.

const SYMPTOMS = [
  'kaszel suchy',
  'kaszel mokry',
  'duszność',
  'świszczący oddech',
  'gorączka',
  'krew w plwocinie',
  'ból w klatce piersiowej',
  'chrapanie / bezdechy w nocy',
  'zmęczenie',
  'chudnięcie',
];

const TESTS = ['RTG klatki piersiowej', 'tomografia (TK)', 'spirometria', 'badania krwi', 'EKG'];

type Smoking = 'nigdy' | 'w przeszłości' | 'obecnie';

interface Data {
  name: string;
  age: string;
  main: string;
  since: string;
  symptoms: string[];
  smoking: Smoking;
  perDay: string;
  years: string;
  meds: string;
  inhalers: string;
  allergies: string;
  tests: string[];
  q1: string;
  q2: string;
  q3: string;
}

const empty: Data = {
  name: '',
  age: '',
  main: '',
  since: '',
  symptoms: [],
  smoking: 'nigdy',
  perDay: '',
  years: '',
  meds: '',
  inhalers: '',
  allergies: '',
  tests: [],
  q1: '',
  q2: '',
  q3: '',
};

function packYears(perDay: string, years: string): number | null {
  const p = Number(perDay.replace(',', '.'));
  const y = Number(years.replace(',', '.'));
  if (!p || !y || p < 0 || y < 0) return null;
  return Math.round((p / 20) * y * 10) / 10;
}

export default function Teczka() {
  const [d, setD] = useState<Data>(empty);
  const [symptom, setSymptom] = useState<Symptom | null>(null);

  // /teczka?objaw=kaszel – wypełnia główny problem i pokazuje pytania, które zada lekarz
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('objaw');
    const s = slug ? getSymptom(slug) : undefined;
    if (s) {
      setSymptom(s);
      setD((prev) => (prev.main ? prev : { ...prev, main: s.name }));
    }
  }, []);
  const [preview, setPreview] = useState(false);
  const [copied, setCopied] = useState(false);

  const set = <K extends keyof Data>(k: K, v: Data[K]) =>
    setD((prev) => {
      const next: Data = { ...prev };
      next[k] = v;
      return next;
    });
  const toggle = (k: 'symptoms' | 'tests', v: string) =>
    setD((prev) => {
      const list = prev[k];
      const updated = list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
      return k === 'symptoms' ? { ...prev, symptoms: updated } : { ...prev, tests: updated };
    });

  const py = d.smoking !== 'nigdy' ? packYears(d.perDay, d.years) : null;
  const questions = [d.q1, d.q2, d.q3].filter(Boolean);

  const rows: [string, string][] = [
    ['Imię', d.name],
    ['Wiek', d.age],
    ['Główny problem', d.main],
    ['Od kiedy', d.since],
    ['Objawy', d.symptoms.join(', ')],
    [
      'Palenie',
      d.smoking === 'nigdy'
        ? 'nie palę i nie paliłem(-am)'
        : `${d.smoking}${d.perDay ? `, ok. ${d.perDay} papierosów dziennie` : ''}${d.years ? `, przez ${d.years} lat` : ''}${py !== null ? ` (ok. ${py} paczkolat)` : ''}`,
    ],
    ['Przyjmowane leki', d.meds],
    ['Inhalatory', d.inhalers],
    ['Alergie', d.allergies],
    ['Wcześniejsze badania (zabieram ze sobą)', d.tests.join(', ')],
    ['Moje pytania', questions.map((q, i) => `${i + 1}. ${q}`).join('\n')],
  ];
  const filled = rows.filter(([, v]) => v.trim().length > 0);

  const asText = () => filled.map(([k, v]) => `${k}: ${v}`).join('\n');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`Teczka na wizytę\n\n${asText()}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (preview) {
    return (
      <div>
        <div className="print-card">
          <p className="eyebrow">Teczka na wizytę</p>
          <h2>{d.name ? `${d.name} – informacje dla lekarza` : 'Informacje dla lekarza'}</h2>
          {filled.length === 0 ? (
            <p className="muted">Nic nie zostało wypełnione.</p>
          ) : (
            <dl>
              {filled.map(([k, v]) => (
                <div key={k} style={{ display: 'contents' }}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className="muted" style={{ fontSize: '0.8rem', marginTop: '1.5rem' }}>
            Przygotowane samodzielnie przez pacjenta na stronie {doctorFullName}. To nie jest dokumentacja medyczna.
          </p>
        </div>
        <div className="tag-row no-print" style={{ marginTop: '1.2rem', gap: '0.6rem' }}>
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            🖨 Drukuj lub zapisz jako PDF
          </button>
          <button type="button" className="btn btn-ghost" onClick={copy}>
            {copied ? '✓ Skopiowano' : 'Kopiuj jako tekst'}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setPreview(false)}>
            ← Popraw
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
    {symptom && (
      <div className="teczka-hint">
        <strong>Lekarz może zapytać – {symptom.name.toLowerCase()}:</strong>
        <ul>
          {symptom.doctorAsks.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
      </div>
    )}
    <form
      className="card form-grid"
      onSubmit={(e) => {
        e.preventDefault();
        setPreview(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
    >
      <div className="form-row-2">
        <div className="field">
          <label htmlFor="t-name">Imię (opcjonalnie)</label>
          <input id="t-name" type="text" value={d.name} onChange={(e) => set('name', e.target.value)} autoComplete="off" />
        </div>
        <div className="field">
          <label htmlFor="t-age">Wiek</label>
          <input id="t-age" type="number" min={0} max={120} value={d.age} onChange={(e) => set('age', e.target.value)} />
        </div>
      </div>

      <div className="field">
        <label htmlFor="t-main">Z czym przychodzisz?</label>
        <textarea
          id="t-main"
          value={d.main}
          onChange={(e) => set('main', e.target.value)}
          placeholder="Np. kaszel, który nie mija od miesiąca"
        />
      </div>

      <div className="field">
        <label htmlFor="t-since">Od kiedy to trwa?</label>
        <input id="t-since" type="text" value={d.since} onChange={(e) => set('since', e.target.value)} placeholder="Np. od połowy października" />
      </div>

      <fieldset className="field">
        <legend>Objawy</legend>
        <div className="checks">
          {SYMPTOMS.map((s) => (
            <label key={s} className="check">
              <input type="checkbox" checked={d.symptoms.includes(s)} onChange={() => toggle('symptoms', s)} />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="field">
        <legend>Palenie papierosów</legend>
        <div className="checks">
          {(['nigdy', 'w przeszłości', 'obecnie'] as Smoking[]).map((s) => (
            <label key={s} className="check">
              <input type="radio" name="smoking" checked={d.smoking === s} onChange={() => set('smoking', s)} />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      {d.smoking !== 'nigdy' && (
        <>
          <div className="form-row-2">
            <div className="field">
              <label htmlFor="t-perday">Ile papierosów dziennie (średnio)?</label>
              <input id="t-perday" type="number" min={0} value={d.perDay} onChange={(e) => set('perDay', e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="t-years">Przez ile lat?</label>
              <input id="t-years" type="number" min={0} value={d.years} onChange={(e) => set('years', e.target.value)} />
            </div>
          </div>
          <p className="pack-years">
            {py !== null ? (
              <>
                To około <strong>{py} paczkolat</strong>. Pulmonolodzy używają tej miary, żeby ocenić, jak bardzo palenie
                mogło obciążyć płuca (1 paczkolato = 20 papierosów dziennie przez rok).
              </>
            ) : (
              'Wpisz liczbę papierosów i lat – policzymy paczkolata, o które często pyta pulmonolog.'
            )}
          </p>
        </>
      )}

      <div className="field">
        <label htmlFor="t-meds">Przyjmowane leki i suplementy (z dawkami)</label>
        <textarea id="t-meds" value={d.meds} onChange={(e) => set('meds', e.target.value)} />
      </div>

      <div className="form-row-2">
        <div className="field">
          <label htmlFor="t-inh">Inhalatory (nazwa, jak często)</label>
          <input id="t-inh" type="text" value={d.inhalers} onChange={(e) => set('inhalers', e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="t-all">Alergie</label>
          <input id="t-all" type="text" value={d.allergies} onChange={(e) => set('allergies', e.target.value)} />
        </div>
      </div>

      <fieldset className="field">
        <legend>Wcześniejsze badania, które zabiorę ze sobą</legend>
        <div className="checks">
          {TESTS.map((s) => (
            <label key={s} className="check">
              <input type="checkbox" checked={d.tests.includes(s)} onChange={() => toggle('tests', s)} />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="field">
        <legend>Moje pytania do lekarza</legend>
        <div className="form-grid" style={{ gap: '0.5rem' }}>
          <input aria-label="Pytanie 1" type="text" value={d.q1} onChange={(e) => set('q1', e.target.value)} placeholder="1." />
          <input aria-label="Pytanie 2" type="text" value={d.q2} onChange={(e) => set('q2', e.target.value)} placeholder="2." />
          <input aria-label="Pytanie 3" type="text" value={d.q3} onChange={(e) => set('q3', e.target.value)} placeholder="3." />
        </div>
      </fieldset>

      <div className="tag-row" style={{ gap: '0.6rem' }}>
        <button type="submit" className="btn btn-primary">
          Gotowe – pokaż Teczkę
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => setD(empty)}>
          Wyczyść
        </button>
      </div>
      <p className="muted" style={{ fontSize: '0.88rem', margin: 0 }}>
        🔒 Nic nie jest wysyłane ani zapisywane. Dane istnieją tylko w tej karcie przeglądarki i znikają po jej
        zamknięciu.
      </p>
    </form>
    </>
  );
}
