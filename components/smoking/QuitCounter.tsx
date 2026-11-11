'use client';

import { useEffect, useState } from 'react';
import { milestones } from '@/lib/content/smoking';

// Licznik po rzuceniu palenia. Dane zostają tylko w tej przeglądarce (localStorage).

const KEY = 'licznik-bez-papierosa';

interface Saved {
  quitAt: string;
  perDay: string;
  price: string;
}

function toLocalInput(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${Math.max(0, Math.floor(minutes))} min`;
  const h = minutes / 60;
  if (h < 48) return `${Math.floor(h)} godz.`;
  const d = h / 24;
  if (d < 60) return `${Math.floor(d)} dni`;
  const m = d / 30.44;
  if (m < 24) return `${Math.floor(m)} mies.`;
  return `${Math.floor(d / 365.25)} lat`;
}

const plnFormatter = new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN', maximumFractionDigits: 0 });
const intFormatter = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 0 });

export default function QuitCounter() {
  const [quitAt, setQuitAt] = useState('');
  const [perDay, setPerDay] = useState('');
  const [price, setPrice] = useState('');
  const [started, setStarted] = useState(false);
  const [now, setNow] = useState<number | null>(null);

  // wczytaj zapisany licznik
  useEffect(() => {
    setNow(Date.now());
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw) as Saved;
        if (s.quitAt) {
          setQuitAt(s.quitAt);
          setPerDay(s.perDay ?? '');
          setPrice(s.price ?? '');
          setStarted(true);
          return;
        }
      }
    } catch {
      /* brak dostępu do pamięci przeglądarki */
    }
    setQuitAt(toLocalInput(new Date()));
  }, []);

  // odświeżaj co 30 sekund
  useEffect(() => {
    if (!started) return;
    const id = window.setInterval(() => setNow(Date.now()), 30000);
    return () => window.clearInterval(id);
  }, [started]);

  const save = () => {
    setStarted(true);
    setNow(Date.now());
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ quitAt, perDay, price } satisfies Saved));
    } catch {
      /* ignorujemy */
    }
  };

  const clear = () => {
    setStarted(false);
    setQuitAt(toLocalInput(new Date()));
    try {
      window.localStorage.removeItem(KEY);
    } catch {
      /* ignorujemy */
    }
  };

  const quitTime = quitAt ? new Date(quitAt).getTime() : NaN;
  const elapsedMin = now !== null && Number.isFinite(quitTime) ? Math.max(0, (now - quitTime) / 60000) : 0;
  const days = elapsedMin / (60 * 24);
  const cigs = Number(perDay.replace(',', '.')) || 0;
  const packPrice = Number(price.replace(',', '.')) || 0;
  const notSmoked = Math.floor(days * cigs);
  const saved = (notSmoked / 20) * packPrice;
  const future = Number.isFinite(quitTime) && now !== null && quitTime > now;

  if (!started) {
    return (
      <form
        className="card form-grid"
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}
      >
        <div className="field">
          <label htmlFor="q-at">Kiedy wypaliłeś(-aś) ostatniego papierosa?</label>
          <input id="q-at" type="datetime-local" value={quitAt} onChange={(e) => setQuitAt(e.target.value)} required />
        </div>
        <div className="form-row-2">
          <div className="field">
            <label htmlFor="q-perday">Ile papierosów dziennie paliłeś(-aś)?</label>
            <input id="q-perday" type="number" min={0} value={perDay} onChange={(e) => setPerDay(e.target.value)} placeholder="np. 15" />
          </div>
          <div className="field">
            <label htmlFor="q-price">Cena paczki (zł)</label>
            <input id="q-price" type="number" min={0} step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="np. 20" />
          </div>
        </div>
        <div>
          <button type="submit" className="btn btn-primary">
            Uruchom licznik
          </button>
        </div>
        <p className="muted" style={{ fontSize: '0.88rem', margin: 0 }}>
          🔒 Licznik zapamięta dane tylko na tym urządzeniu. Nic nie jest wysyłane.
        </p>
      </form>
    );
  }

  return (
    <div className="quit">
      {future ? (
        <div className="card">
          <h3>Twój dzień rzucenia palenia jeszcze przed Tobą</h3>
          <p className="muted" style={{ margin: 0 }}>
            Licznik ruszy, gdy nadejdzie wybrana data. To dobry czas, żeby przygotować się z pomocą lekarza lub
            infolinii – numery znajdziesz poniżej.
          </p>
        </div>
      ) : (
        <div className="quit-stats">
          <div>
            <strong>{formatDuration(elapsedMin)}</strong>
            <span>bez papierosa</span>
          </div>
          <div>
            <strong>{cigs ? intFormatter.format(notSmoked) : '—'}</strong>
            <span>niewypalonych papierosów</span>
          </div>
          <div>
            <strong>{cigs && packPrice ? plnFormatter.format(saved) : '—'}</strong>
            <span>zostało w portfelu</span>
          </div>
        </div>
      )}

      <ol className="quit-timeline">
        {milestones.map((m) => {
          const reached = !future && elapsedMin >= m.minutes;
          const pct = future ? 0 : Math.min(100, (elapsedMin / m.minutes) * 100);
          return (
            <li key={m.label} className={reached ? 'is-reached' : ''}>
              <span className="quit-dot" aria-hidden="true">
                {reached ? '✓' : ''}
              </span>
              <div>
                <strong>{m.label}</strong>
                <p>{m.text}</p>
                {!reached && (
                  <div className="quit-progress" aria-label={`Postęp: ${Math.floor(pct)}%`}>
                    <span style={{ width: `${pct}%` }} />
                  </div>
                )}
                {!reached && !future && (
                  <small className="muted">jeszcze ok. {formatDuration(m.minutes - elapsedMin)}</small>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="tag-row" style={{ gap: '0.6rem' }}>
        <button type="button" className="btn btn-ghost" onClick={() => setStarted(false)}>
          Zmień dane
        </button>
        <button type="button" className="btn btn-ghost" onClick={clear}>
          Wyzeruj licznik
        </button>
      </div>
      <p className="muted" style={{ fontSize: '0.88rem' }}>
        Potknięcie to nie porażka. Jeśli zapalisz – ustaw nową datę i zacznij od nowa. Większość osób rzuca na dobre po kilku
        próbach.
      </p>
    </div>
  );
}
