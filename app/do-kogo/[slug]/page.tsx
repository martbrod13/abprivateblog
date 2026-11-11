import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { symptoms, getSymptom, regions } from '@/lib/content/symptoms';
import { getSpecialist } from '@/lib/content/specialists';
import { getOrgan } from '@/lib/content/organs';
import { getSituation } from '@/lib/content/kompas';
import { site } from '@/lib/site';
import ReviewNote, { ReviewedBadge } from '@/components/ReviewNote';
import ShareButton from '@/components/ShareButton';
import OrganIcon from '@/components/atlas/OrganIcon';
import JsonLd from '@/components/JsonLd';
import ReadAloud from '@/components/ReadAloud';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return symptoms.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getSymptom(slug);
  if (!s) return {};
  return {
    title: `${s.name} – do jakiego lekarza iść?`,
    description: `${s.intro} Od kogo zacząć, którzy specjaliści się tym zajmują i kiedy nie czekać.`,
  };
}

function ReferralBadge({ referral }: { referral: boolean }) {
  return referral ? (
    <span className="ref-badge">skierowanie na NFZ</span>
  ) : (
    <span className="ref-badge ref-free">bez skierowania</span>
  );
}

export default async function SymptomPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const s = getSymptom(slug);
  if (!s) notFound();

  const region = regions.find((r) => r.id === s.region);
  const first = getSpecialist(s.firstStep.specialist);
  const situation = s.kompas ? getSituation(s.kompas) : undefined;
  const related = symptoms.filter((x) => x.region === s.region && x.slug !== s.slug);

  return (
    <article className="container" id="czytaj">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'MedicalWebPage',
          name: `${s.name} – do jakiego lekarza?`,
          about: { '@type': 'MedicalSignOrSymptom', name: s.name },
          inLanguage: 'pl',
          url: `${site.url}/do-kogo/${s.slug}`,
        }}
      />
      <header className="page-head narrow">
        <nav className="breadcrumbs" aria-label="Okruszki">
          <Link href="/do-kogo">Do kogo z tym?</Link> /{' '}
          {region && <Link href={`/do-kogo?obszar=${region.id}`}>{region.name}</Link>} / {s.name}
        </nav>
        <h1>{s.name}</h1>
        <p className="lead">{s.intro}</p>
        {s.reviewed ? <ReviewedBadge /> : <ReviewNote />}
        <ReadAloud targetId="czytaj" />
      </header>

      <div className="article-grid">
        <div>
          {s.urgent.length > 0 && (
            <div className="redflag-box" style={{ marginBottom: '1.5rem' }}>
              <h3>Nie czekaj na wizytę – dzwoń na 112 lub jedź na SOR, gdy:</h3>
              <ul>
                {s.urgent.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
              <a className="btn btn-primary" href="tel:112" style={{ background: 'var(--red)', marginTop: '0.9rem' }}>
                📞 112
              </a>
            </div>
          )}

          <section className="first-step">
            <span className="eyebrow">Pierwszy krok</span>
            <h2>{first?.name ?? 'Lekarz rodzinny'}</h2>
            <p>{s.firstStep.text}</p>
            {first && (
              <div className="tag-row">
                <ReferralBadge referral={first.referral} />
                <Link href={`/specjalisci/${first.slug}`}>Kim jest {first.name.split(' (')[0].toLowerCase()}? →</Link>
              </div>
            )}
          </section>

          <h2 style={{ marginTop: '2.2rem' }}>Kto się tym zajmuje</h2>
          <ol className="route-list">
            {s.specialists.map((x) => {
              const sp = getSpecialist(x.slug);
              if (!sp) return null;
              return (
                <li key={x.slug}>
                  <Link href={`/specjalisci/${sp.slug}`} className="route-item">
                    <div>
                      <strong>{sp.name}</strong>
                      <span>{x.when}</span>
                    </div>
                    <ReferralBadge referral={sp.referral} />
                  </Link>
                </li>
              );
            })}
          </ol>

          <div className="cards-2" style={{ marginTop: '2rem' }}>
            <section className="card">
              <h3 style={{ fontSize: '1.15rem' }}>🔬 Badania, które mogą być potrzebne</h3>
              <ul style={{ paddingLeft: '1.1rem', marginBottom: 0 }}>
                {s.tests.map((t) => (
                  <li key={t} className="muted">
                    {t}
                  </li>
                ))}
              </ul>
            </section>
            <section className="card">
              <h3 style={{ fontSize: '1.15rem' }}>💬 O co zapyta lekarz</h3>
              <ul style={{ paddingLeft: '1.1rem' }}>
                {s.doctorAsks.map((t) => (
                  <li key={t} className="muted">
                    {t}
                  </li>
                ))}
              </ul>
              <Link className="btn btn-primary" href={`/teczka?objaw=${s.slug}`}>
                Przygotuj odpowiedzi w Teczce
              </Link>
            </section>
          </div>
        </div>

        <aside>
          {situation && (
            <div className="card" style={{ borderColor: 'var(--accent)' }}>
              <h3 style={{ fontSize: '1.1rem' }}>🚦 Nie wiesz, czy to pilne?</h3>
              <p className="muted" style={{ fontSize: '0.95rem' }}>
                Odpowiedz na kilka pytań w Kompasie.
              </p>
              <Link className="btn btn-primary" href={`/kompas?sytuacja=${situation.slug}`}>
                Kompas: {situation.title.toLowerCase()}
              </Link>
            </div>
          )}
          {s.organs && s.organs.length > 0 && (
            <div className="card">
              <h3 style={{ fontSize: '1.1rem' }}>Zrozum, co się dzieje</h3>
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
          <div className="card">
            <h3 style={{ fontSize: '1.1rem' }}>Pomagasz komuś bliskiemu?</h3>
            <p className="muted" style={{ fontSize: '0.95rem' }}>
              Wyślij tę kartę rodzicom albo partnerowi.
            </p>
            <ShareButton title={`${s.name} – do kogo z tym?`} text={s.intro} />
          </div>
          {related.length > 0 && (
            <div className="card">
              <h3 style={{ fontSize: '1.1rem' }}>Inne objawy: {region?.name.toLowerCase()}</h3>
              <ul style={{ paddingLeft: '1.1rem', margin: 0 }}>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/do-kogo/${r.slug}`}>{r.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
