import { doctorFullName } from '@/lib/content/doctor';

// Uczciwa informacja dla czytelnika: treść czeka na sprawdzenie przez lekarza.
// Znika automatycznie, gdy w danych ustawisz `reviewed: true`.

export default function ReviewNote({ compact = false }: { compact?: boolean }) {
  return (
    <div className="review-note" role="note">
      <span aria-hidden="true">✎</span>
      <span>
        {compact
          ? 'Wersja robocza – treść czeka na weryfikację lekarza.'
          : `Wersja robocza – ta treść czeka na weryfikację przez ${doctorFullName}. Do tego czasu traktuj ją wyłącznie jako ogólną informację.`}
      </span>
    </div>
  );
}

export function ReviewedBadge({ date }: { date?: string }) {
  return (
    <p className="reviewed-badge">
      <span aria-hidden="true">✓</span> Sprawdzone przez {doctorFullName}
      {date ? ` · ${date}` : ''}
    </p>
  );
}
