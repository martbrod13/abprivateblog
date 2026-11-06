import type { Metadata } from 'next';
import Link from 'next/link';
import { comparisons } from '@/lib/content/comparisons';

export const metadata: Metadata = {
  title: 'Czym to się różni? Porównania objawów i chorób',
  description: 'Kaszel suchy czy mokry, przeziębienie czy grypa, astma czy POChP – proste porównania obok siebie.',
};

export default function ComparisonsPage() {
  return (
    <div className="container">
      <header className="page-head narrow">
        <span className="eyebrow">Czym to się różni?</span>
        <h1>Podobne objawy, różne sprawy</h1>
        <p className="lead">
          Porównania obok siebie pomagają zrozumieć, co się dzieje i lepiej opisać objawy lekarzowi. Nie służą do
          stawiania diagnozy.
        </p>
      </header>
      <div className="cards-2">
        {comparisons.map((c) => (
          <Link key={c.slug} href={`/czym-sie-rozni/${c.slug}`} className="card post-card">
            <div className="tag-row">
              <span className={`chip chip-level-${c.level}`}>{c.level === 'podstawy' ? 'Podstawy' : 'Dla dociekliwych'}</span>
            </div>
            <div className="versus">
              <span>{c.a}</span>
              <i>czy</i>
              <span>{c.b}</span>
            </div>
            <p className="muted" style={{ margin: 0 }}>
              {c.intro}
            </p>
            <span className="link-arrow">Porównaj →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
