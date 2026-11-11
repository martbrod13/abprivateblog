import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { specialists, getSpecialist } from '@/lib/content/specialists';
import { symptoms } from '@/lib/content/symptoms';
import { getOrgan } from '@/lib/content/organs';
import { doctor } from '@/lib/content/doctor';
import ReviewNote, { ReviewedBadge } from '@/components/ReviewNote';
import OrganIcon from '@/components/atlas/OrganIcon';
import ReadAloud from '@/components/ReadAloud';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return specialists.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getSpecialist(slug);
  if (!s) return {};
  return { title: `${s.name} – czym się zajmuje i z czym do niego iść`, description: s.short };
}

export default async function SpecialistPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const s = getSpecialist(slug);
  if (!s) notFound();

  // objawy, z którymi trafia się do tego specjalisty
  const routes = symptoms.filter((x) => x.firstStep.specialist === s.slug || x.specialists.some((y) => y.slug === s.slug));
  const isDad = s.slug === 'pulmonolog' || s.slug === 'internista';

  return (
    <article className="container" id="czytaj">
      <header className="page-head narrow">
        <nav className="breadcrumbs" aria-label="Okruszki">
          <Link href="/do-kogo">Do kogo z tym?</Link> / <Link href="/specjalisci">Specjaliści</Link> / {s.name}
        </nav>
        <span className="eyebrow">{s.field}</span>
        <h1>{s.name}</h1>
        <p className="lead">{s.short}</p>
        <div className="tag-row" style={{ marginBottom: '0.5rem' }}>
          {s.referral ? (
            <span className="ref-badge">na NFZ potrzebne skierowanie</span>
          ) : (
            <span className="ref-badge ref-free">na NFZ bez skierowania</span>
          )}
          {s.referralNote && <span className="muted" style={{ fontSize: '0.9rem' }}>{s.referralNote}</span>}
        </div>
        {s.reviewed ? <ReviewedBadge /> : <ReviewNote />}
        <ReadAloud targetId="czytaj" />
      </header>

      <div className="article-grid">
        <div className="prose">
          <h2 style={{ marginTop: 0 }}>Z czym iść</h2>
          <ul className="does-list">
            {s.goWith.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>

          <h2>Jak wygląda wizyta</h2>
          <p>{s.visit}</p>

          <h2>Badania, które często zleca</h2>
          <div className="specialists">
            {s.tests.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>

          {routes.length > 0 && (
            <>
              <h2>Objawy, z którymi trafia się do tego lekarza</h2>
              <ul className="route-list">
                {routes.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/do-kogo/${r.slug}`} className="route-item">
                      <div>
                        <strong>{r.name}</strong>
                        <span>
                          {r.firstStep.specialist === s.slug
                            ? 'pierwszy krok'
                            : r.specialists.find((y) => y.slug === s.slug)?.when}
                        </span>
                      </div>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside>
          {isDad && (
            <div className="card" style={{ borderColor: 'var(--accent)' }}>
              <h3 style={{ fontSize: '1.1rem' }}>
                {doctor.title} {doctor.firstName} {doctor.lastName}
              </h3>
              <p className="muted" style={{ fontSize: '0.95rem' }}>
                {doctor.specialties.join(', ')} – przyjmuje w Będzinie, Sosnowcu, Katowicach i Piekarach Śląskich.
              </p>
              <a className="btn btn-primary" href={doctor.bookingUrl} target="_blank" rel="noopener noreferrer">
                Umów wizytę
              </a>
            </div>
          )}
          {s.organs && s.organs.length > 0 && (
            <div className="card">
              <h3 style={{ fontSize: '1.1rem' }}>Narządy w Atlasie ciała</h3>
              <ul className="connections">
                {s.organs.map((o) => {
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
          {s.slug === 'pulmonolog' && (
            <div className="card">
              <h3 style={{ fontSize: '1.1rem' }}>Nie rozumiesz opisu RTG lub TK?</h3>
              <p className="muted" style={{ fontSize: '0.95rem' }}>
                Wklej fragment opisu – wyjaśnimy trudne słowa.
              </p>
              <Link className="btn btn-ghost" href="/slownik">
                Otwórz słownik
              </Link>
            </div>
          )}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem' }}>Przed wizytą</h3>
            <p className="muted" style={{ fontSize: '0.95rem' }}>
              Zabierz wyniki badań, listę leków i zapisane pytania.
            </p>
            <Link className="btn btn-ghost" href="/teczka">
              Przygotuj Teczkę
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
