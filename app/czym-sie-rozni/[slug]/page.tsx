import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { comparisons, getComparison } from '@/lib/content/comparisons';
import { getOrgan } from '@/lib/content/organs';
import ReviewNote, { ReviewedBadge } from '@/components/ReviewNote';
import OrganIcon from '@/components/atlas/OrganIcon';
import ReadAloud from '@/components/ReadAloud';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return comparisons.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) return {};
  return { title: c.title, description: c.intro };
}

export default async function ComparisonPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) notFound();

  return (
    <article className="container" id="czytaj">
      <header className="page-head narrow">
        <nav className="breadcrumbs" aria-label="Okruszki">
          <Link href="/czym-sie-rozni">Czym to się różni?</Link> / {c.title}
        </nav>
        <span className={`chip chip-level-${c.level}`}>{c.level === 'podstawy' ? 'Podstawy' : 'Dla dociekliwych'}</span>
        <h1 style={{ marginTop: '0.8rem' }}>{c.title}</h1>
        <p className="lead">{c.intro}</p>
        {c.reviewed ? <ReviewedBadge /> : <ReviewNote />}
        <ReadAloud targetId="czytaj" />
      </header>

      <div className="compare-table" role="table" aria-label={c.title}>
        <div className="compare-head" role="row">
          <div className="col-label" role="columnheader" />
          <div className="col-a" role="columnheader">
            {c.a}
          </div>
          <div className="col-b" role="columnheader">
            {c.b}
          </div>
        </div>
        {c.rows.map((r) => (
          <div className="compare-row" role="row" key={r.label} data-read-text={`${r.label}. ${c.a}: ${r.a}. ${c.b}: ${r.b}.`}>
            <div className="label" role="rowheader">
              {r.label}
            </div>
            <div role="cell">{r.a}</div>
            <div role="cell">{r.b}</div>
          </div>
        ))}
      </div>

      <div className="article-grid" style={{ marginTop: '2.5rem' }}>
        <div className="prose">
          <div className="quick-box">
            <strong>Najważniejsze:</strong> {c.takeaway}
          </div>
          <h2>Kiedy do lekarza</h2>
          <ul>
            {c.whenDoctor.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
          {c.redFlag && (
            <div className="redflag-box" style={{ marginTop: '1.5rem' }}>
              <h3>Sygnał alarmowy</h3>
              <p style={{ margin: 0 }}>{c.redFlag}</p>
            </div>
          )}
        </div>
        <aside>
          {c.relatedOrgans && (
            <div className="card">
              <h3 style={{ fontSize: '1.1rem' }}>Zobacz w Atlasie ciała</h3>
              <ul className="connections">
                {c.relatedOrgans.map((o) => {
                  const organ = getOrgan(o);
                  if (!organ) return null;
                  return (
                    <li key={o}>
                      <Link href={`/atlas/${o}`}>
                        <OrganIcon slug={o} />
                        <span>
                          <strong>{organ.name}</strong>
                          <small>{organ.tagline}</small>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
