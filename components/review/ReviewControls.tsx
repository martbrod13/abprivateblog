'use client';

// Narzędzia recenzji dla lekarza: przy każdej treści „OK” / „Do poprawy” + notatka.
// Wszystko zapisuje się WYŁĄCZNIE w tej przeglądarce (localStorage) – nic nie jest wysyłane.
// Na górze strony podsumowanie i eksport uwag (kopiuj / pobierz plik / e-mail).

import { useEffect, useState } from 'react';

type Status = 'ok' | 'fix';

interface Entry {
  status?: Status;
  note?: string;
  title: string;
  file: string;
  slug: string;
  section: string;
}

type Store = Record<string, Entry>;

const KEY = 'oddech-recenzja-v1';
const EVENT = 'oddech-recenzja-change';

function load(): Store {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Store) : {};
  } catch {
    return {};
  }
}

function save(store: Store) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    /* np. tryb prywatny – trudno, uwagi zostaną tylko do odświeżenia strony */
  }
  window.dispatchEvent(new Event(EVENT));
}

function useStore(): Store {
  const [store, setStore] = useState<Store>({});
  useEffect(() => {
    const sync = () => setStore(load());
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);
  return store;
}

export interface ItemReviewProps {
  id: string;
  title: string;
  file: string;
  slug: string;
  section: string;
}

export function ItemReview({ id, title, file, slug, section }: ItemReviewProps) {
  const store = useStore();
  const entry = store[id];
  const [note, setNote] = useState('');
  const [noteOpen, setNoteOpen] = useState(false);

  useEffect(() => {
    if (entry?.note && !noteOpen) {
      setNote(entry.note);
      setNoteOpen(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entry?.note]);

  function update(patch: Partial<Entry>) {
    const all = load();
    const next: Entry = { ...(all[id] ?? { title, file, slug, section }), title, file, slug, section, ...patch };
    if (!next.status && !next.note) delete all[id];
    else all[id] = next;
    save(all);
  }

  function toggle(status: Status) {
    update({ status: entry?.status === status ? undefined : status });
    if (status === 'fix') setNoteOpen(true);
  }

  return (
    <div className="rv-controls no-print" data-noread>
      <div className="rv-buttons" role="group" aria-label={`Ocena: ${title}`}>
        <button
          type="button"
          className={`rv-btn rv-ok${entry?.status === 'ok' ? ' is-on' : ''}`}
          aria-pressed={entry?.status === 'ok'}
          onClick={() => toggle('ok')}
        >
          ✓ Zatwierdzam
        </button>
        <button
          type="button"
          className={`rv-btn rv-fix${entry?.status === 'fix' ? ' is-on' : ''}`}
          aria-pressed={entry?.status === 'fix'}
          onClick={() => toggle('fix')}
        >
          ✎ Do poprawy
        </button>
        {!noteOpen && (
          <button type="button" className="rv-btn rv-plain" onClick={() => setNoteOpen(true)}>
            + Notatka
          </button>
        )}
      </div>
      {noteOpen && (
        <label className="rv-note">
          <span>Uwagi do: {title}</span>
          <textarea
            rows={3}
            value={note}
            placeholder="Co zmienić, dopisać albo usunąć? Można pisać skrótami."
            onChange={(e) => setNote(e.target.value)}
            onBlur={() => update({ note: note.trim() || undefined })}
          />
        </label>
      )}
    </div>
  );
}

function buildReport(store: Store): string {
  const entries = Object.values(store);
  const ok = entries.filter((e) => e.status === 'ok');
  const fix = entries.filter((e) => e.status === 'fix');
  const noteOnly = entries.filter((e) => !e.status && e.note);
  const line = (e: Entry) => `- [${e.file}] ${e.slug} – ${e.title}`;
  const withNote = (e: Entry) => (e.note ? `${line(e)}\n    Uwaga: ${e.note.replace(/\n/g, '\n    ')}` : line(e));

  const out: string[] = [];
  out.push('RECENZJA TREŚCI – Oddech i Ciało');
  out.push(`Data: ${new Date().toLocaleString('pl-PL')}`);
  out.push('');
  out.push(`ZATWIERDZONE (${ok.length}) – w danym pliku ustaw przy tej pozycji reviewed: true`);
  out.push(...(ok.length ? ok.map(withNote) : ['(brak)']));
  out.push('');
  out.push(`DO POPRAWY (${fix.length})`);
  out.push(...(fix.length ? fix.map(withNote) : ['(brak)']));
  if (noteOnly.length) {
    out.push('');
    out.push(`SAME NOTATKI (${noteOnly.length})`);
    out.push(...noteOnly.map(withNote));
  }
  return out.join('\n');
}

export function ReviewSummary({ total }: { total: number }) {
  const store = useStore();
  const [msg, setMsg] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const entries = Object.values(store);
  const ok = entries.filter((e) => e.status === 'ok').length;
  const fix = entries.filter((e) => e.status === 'fix').length;
  const notes = entries.filter((e) => e.note).length;
  const pct = total ? Math.round((ok / total) * 100) : 0;

  function flash(text: string) {
    setMsg(text);
    window.setTimeout(() => setMsg(''), 3500);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(buildReport(store));
      flash('Skopiowano – wklej w wiadomość do Martyny.');
    } catch {
      flash('Nie udało się skopiować. Użyj „Pobierz plik”.');
    }
  }

  function download() {
    const blob = new Blob([buildReport(store)], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `recenzja-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function mail() {
    const body = buildReport(store);
    // Długie wiadomości bywają ucinane przez programy pocztowe – wtedy lepiej plik.
    if (body.length > 1800) {
      flash('Uwag jest dużo – pobierz plik i dołącz go do e-maila.');
      return;
    }
    window.location.href = `mailto:?subject=${encodeURIComponent('Recenzja treści – Oddech i Ciało')}&body=${encodeURIComponent(body)}`;
  }

  function clear() {
    if (!confirmClear) {
      setConfirmClear(true);
      window.setTimeout(() => setConfirmClear(false), 4000);
      return;
    }
    save({});
    setConfirmClear(false);
    flash('Wyczyszczono wszystkie oceny i notatki z tej przeglądarki.');
  }

  return (
    <div className="rv-summary card no-print" data-noread>
      <div className="rv-summary-top">
        <div>
          <strong className="rv-big">
            {ok} / {total}
          </strong>
          <span className="rv-muted"> zatwierdzonych przez Ciebie</span>
        </div>
        <div className="rv-pills">
          <span className="rv-pill rv-pill-fix">✎ do poprawy: {fix}</span>
          <span className="rv-pill">notatki: {notes}</span>
        </div>
      </div>
      <div className="rv-bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <span style={{ width: `${pct}%` }} />
      </div>
      <div className="rv-actions">
        <button type="button" className="btn btn-primary" onClick={copy} disabled={!entries.length}>
          Kopiuj uwagi
        </button>
        <button type="button" className="btn btn-ghost" onClick={download} disabled={!entries.length}>
          Pobierz plik .txt
        </button>
        <button type="button" className="btn btn-ghost" onClick={mail} disabled={!entries.length}>
          Otwórz e-mail
        </button>
        <button type="button" className="btn btn-ghost rv-clear" onClick={clear} disabled={!entries.length}>
          {confirmClear ? 'Na pewno? Kliknij jeszcze raz' : 'Wyczyść'}
        </button>
      </div>
      <p className="rv-muted rv-small" aria-live="polite">
        {msg || 'Oceny i notatki zapisują się tylko w tej przeglądarce, na tym urządzeniu. Nic nie jest wysyłane.'}
      </p>
    </div>
  );
}
