import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { organs, getOrgan } from '@/lib/content/organs';
import { systems } from '@/lib/content/systems';
import { kompas } from '@/lib/content/kompas';
import { comparisons } from '@/lib/content/comparisons';
import { posts } from '@/lib/content/posts';
import { symptoms } from '@/lib/content/symptoms';
import { getSpecialist } from '@/lib/content/specialists';
import { doctor } from '@/lib/content/doctor';
import { site } from '@/lib/site';
import OrganIcon from '@/components/atlas/OrganIcon';
import ModeTabs from '@/components/ModeTabs';
import ReviewNote, { ReviewedBadge } from '@/components/ReviewNote';
import JsonLd from '@/components/JsonLd';
import ReadAloud from '@/components/ReadAloud';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return organs.map((o) => ({ slug: o.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const organ = getOrgan(slug);
  if (!organ) return {};
  return {
    title: `${organ.name} – jak działa i kiedy iść do lekarza`,
    description: organ.what,
  };
}

export default async function OrganPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const organ = getOrgan(slug);
  if (!organ) notFound();

  const organSystems = systems.filter((s) => organ.systems.includes(s.id));
  const relatedKompas = kompas.filter((k) => k.relatedOrgans?.includes(organ.slug));
  const relatedComparisons = comparisons.filter((c) => c.relatedOrgans?.includes(organ.slug));
  const relatedPosts = posts.filter((p) => p.relatedOrgans?.includes(organ.slug));
  const organSymptoms = symptoms.filter((s) => s.organs?.includes(organ.slug));

  const learn = (
    <div className="article-grid">
      <div className="prose">
        <h2 style={{ marginTop: 0 }}>Co robi {organ.name.toLowerCase()}?</h2>
        <ul className="does-list">
          {organ.does.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>

        <details className="deep">
          <summary>
            <span className="chip chip-level-dociekliwi">Dla dociekliwych</span> Jak to działa dokładniej
          </summary>
          <div>
            {organ.deep.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </details>

        <h2>Z czym współpracuje</h2>
        <ul className="connections">
          {organ.connections.map((c) => {
            const other = getOrgan(c.slug);
            if (!other) return null;
            return (
              <li key={c.slug}>
                <Link href={`/atlas/${c.slug}`}>
                  <OrganIcon slug={c.slug} />
                  <span>
                    <strong>{other.name}</strong>
                    <small>{c.why}</small>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <h2>Jak o to dbać</h2>
        <ul>
          {organ.care.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
      <aside>
        <p className="fact">💡 {organ.fact}</p>
        <div className="card">
          <h3 style={{ fontSize: '1.1rem' }}>Zobacz w modelu 3D</h3>
          <p className="muted" style={{ fontSize: '0.95rem' }}>
            Sprawdź, gdzie dokładnie leży {organ.name.toLowerCase()} i jak sąsiaduje z innymi narządami.
          </p>
          <Link className="btn btn-ghost" href={`/atlas?narzad=${organ.slug}`}>
            Otwórz w Atlasie
          </Link>
        </div>
      </aside>
    </div>
  );

  const trouble = (
    <div className="article-grid">
      <div className="prose">
        <div className="redflag-box">
          <h3>Nie czekaj – dzwoń na 112 lub jedź na SOR</h3>
          <ul>
            {organ.trouble.redFlags.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>

        <h2>Objawy, z którymi warto pójść do lekarza</h2>
        <p>
          Każdy z tych objawów może mieć wiele przyczyn – także niezwiązanych z tym narządem. Ta lista nie służy do
          stawiania diagnozy, tylko pomaga zdecydować, czy i kiedy szukać pomocy.
        </p>
        <ul>
          {organ.trouble.signs.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        <h2>Do kogo z tym?</h2>
        <div className="card">
          <p>
            <strong>Pierwszy krok:</strong> {organ.trouble.firstStep}
          </p>
          <p style={{ marginBottom: '0.5rem' }}>
            <strong>Specjaliści, którzy się tym zajmują:</strong>
          </p>
          <div className="specialists">
            {organ.trouble.specialists.map((name) => {
              const sp = getSpecialist(name);
              return sp ? (
                <Link key={name} className="chip" href={`/specjalisci/${sp.slug}`}>
                  {name}
                </Link>
              ) : (
                <span key={name} className="chip">
                  {name}
                </span>
              );
            })}
          </div>
          <p className="muted" style={{ marginTop: '1rem', marginBottom: 0, fontSize: '0.92rem' }}>
            Na NFZ do większości specjalistów potrzebne jest skierowanie, zwykle od lekarza rodzinnego.
          </p>
        </div>
      </div>
      <aside>
        {organSymptoms.length > 0 && (
          <div className="card" style={{ borderColor: 'var(--accent)' }}>
            <h3 style={{ fontSize: '1.1rem' }}>Do kogo z tym?</h3>
            <ul style={{ paddingLeft: '1.1rem', margin: 0 }}>
              {organSymptoms.map((s) => (
                <li key={s.slug}>
                  <Link href={`/do-kogo/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        {relatedKompas.length > 0 && (
          <div className="card">
            <h3 style={{ fontSize: '1.1rem' }}>Sprawdź w Kompasie, jak pilne to jest</h3>
            <ul style={{ paddingLeft: '1.1rem', margin: 0 }}>
              {relatedKompas.map((k) => (
                <li key={k.slug}>
                  <Link href={`/kompas?sytuacja=${k.slug}`}>
                    {k.icon} {k.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem' }}>Przygotuj się do wizyty</h3>
          <p className="muted" style={{ fontSize: '0.95rem' }}>
            Wypełnij Teczkę na wizytę – wydrukujesz ją albo pokażesz lekarzowi na telefonie.
          </p>
          <Link className="btn btn-ghost" href="/teczka">
            Otwórz Teczkę
          </Link>
        </div>
      </aside>
    </div>
  );

  return (
    <article>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'MedicalWebPage',
          name: organ.name,
          about: { '@type': 'AnatomicalStructure', name: organ.name, alternateName: organ.latin },
          description: organ.what,
          inLanguage: 'pl',
          url: `${site.url}/atlas/${organ.slug}`,
          ...(organ.reviewed
            ? {
                reviewedBy: {
                  '@type': 'Physician',
                  name: `${doctor.firstName} ${doctor.lastName}`,
                },
              }
            : {}),
        }}
      />
      <div className="container" id="czytaj">
        <div className="organ-hero">
          <div className="organ-hero-art">
            <OrganIcon slug={organ.slug} title={organ.name} />
          </div>
          <div>
            <nav className="breadcrumbs" aria-label="Okruszki">
              <Link href="/atlas">Atlas ciała</Link> / {organ.name}
            </nav>
            <div className="tag-row" style={{ marginBottom: '0.7rem' }}>
              {organSystems.map((s) => (
                <span key={s.id} className="chip">
                  <i style={{ width: 8, height: 8, borderRadius: '50%', background: s.color, display: 'inline-block' }} />
                  Układ {s.name.toLowerCase()}
                </span>
              ))}
            </div>
            <h1 style={{ marginBottom: '0.2rem' }}>{organ.name}</h1>
            <p className="muted" style={{ fontStyle: 'italic' }}>
              {organ.latin}
            </p>
            <p className="lead">{organ.what}</p>
            {organ.reviewed ? <ReviewedBadge /> : <ReviewNote />}
            <ReadAloud targetId="czytaj" />
          </div>
        </div>

        <ModeTabs learn={learn} trouble={trouble} />

        {(relatedComparisons.length > 0 || relatedPosts.length > 0) && (
          <section className="section-tight">
            <h2>Czytaj dalej</h2>
            <div className="cards-3">
              {relatedComparisons.map((c) => (
                <Link key={c.slug} href={`/czym-sie-rozni/${c.slug}`} className="card post-card">
                  <span className="chip">Czym to się różni?</span>
                  <h3>{c.title}</h3>
                </Link>
              ))}
              {relatedPosts.map((p) => (
                <Link key={p.slug} href={`/z-gabinetu/${p.slug}`} className="card post-card">
                  <span className="chip">Z gabinetu</span>
                  <h3>{p.title}</h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
