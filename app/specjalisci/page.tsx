import type { Metadata } from 'next';
import Link from 'next/link';
import { specialists, noReferralExtra } from '@/lib/content/specialists';

export const metadata: Metadata = {
  title: 'Specjaliści – kto czym się zajmuje i czy potrzebne jest skierowanie',
  description:
    'Kim jest pulmonolog, gastroenterolog czy reumatolog? Z czym do nich iść, jak wygląda wizyta i czy na NFZ potrzebne jest skierowanie.',
};

export default function SpecialistsPage() {
  const free = specialists.filter((s) => !s.referral);
  return (
    <div className="container">
      <header className="page-head narrow">
        <nav className="breadcrumbs" aria-label="Okruszki">
          <Link href="/do-kogo">Do kogo z tym?</Link> / Specjaliści
        </nav>
        <span className="eyebrow">Specjaliści</span>
        <h1>Kto czym się zajmuje?</h1>
        <p className="lead">
          Krótkie karty lekarzy i specjalistów: z czym do nich iść, jak wygląda wizyta, jakie badania zwykle zlecają i
          czy na NFZ potrzebujesz skierowania.
        </p>
      </header>

      <div className="noref-box">
        <strong>Na NFZ bez skierowania:</strong> {free.map((s) => s.name.split(' (')[0].toLowerCase()).join(', ')},{' '}
        {noReferralExtra.join(', ')}. Do pozostałych specjalistów skierowanie wystawia zwykle lekarz rodzinny.{' '}
        <Link href="/sciezka-pacjenta">Więcej o skierowaniach →</Link>
      </div>

      <div className="spec-grid">
        {specialists.map((s) => (
          <Link key={s.slug} href={`/specjalisci/${s.slug}`} className="card spec-card">
            <div className="tag-row" style={{ justifyContent: 'space-between' }}>
              <span className="muted" style={{ fontSize: '0.85rem' }}>
                {s.field}
              </span>
              {s.referral ? <span className="ref-badge">skierowanie</span> : <span className="ref-badge ref-free">bez skierowania</span>}
            </div>
            <h2>{s.name}</h2>
            <p className="muted">{s.short}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
