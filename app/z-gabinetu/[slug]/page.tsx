import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts, getPost } from '@/lib/content/posts';
import { getOrgan } from '@/lib/content/organs';
import { doctor, doctorFullName } from '@/lib/content/doctor';
import { site } from '@/lib/site';
import { formatDate } from '@/lib/format';
import DepthToggle from '@/components/DepthToggle';
import ReviewNote, { ReviewedBadge } from '@/components/ReviewNote';
import OrganIcon from '@/components/atlas/OrganIcon';
import JsonLd from '@/components/JsonLd';
import ReadAloud from '@/components/ReadAloud';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return posts.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return { title: p.title, description: p.short[0] };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const short = (
    <div className="quick-box">
      <ul>
        {post.short.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  );

  const full = (
    <div className="prose">
      {post.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {s.list && (
            <ul>
              {s.list.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );

  return (
    <article className="container" id="czytaj">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'MedicalWebPage',
          headline: post.title,
          datePublished: post.date,
          inLanguage: 'pl',
          url: `${site.url}/z-gabinetu/${post.slug}`,
          author: { '@type': 'Physician', name: `${doctor.firstName} ${doctor.lastName}` },
        }}
      />
      <div className="article-grid" style={{ paddingTop: '3rem' }}>
        <div>
          <nav className="breadcrumbs" aria-label="Okruszki">
            <Link href="/z-gabinetu">Z gabinetu</Link> / {post.title}
          </nav>
          <div className="tag-row">
            <span className={`chip chip-level-${post.level}`}>{post.level === 'podstawy' ? 'Podstawy' : 'Dla dociekliwych'}</span>
            {post.tags.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
          <h1 style={{ marginTop: '0.8rem' }}>{post.title}</h1>
          <p className="muted">
            {doctorFullName} · {formatDate(post.date)}
          </p>
          {post.reviewed ? <ReviewedBadge /> : <ReviewNote />}
          <ReadAloud targetId="czytaj" />

          <div className="patient-asks">
            <small>Pacjent pyta</small>
            <p>„{post.question}”</p>
          </div>

          {post.audio ? (
            <div className="audio-box">
              <span aria-hidden="true" style={{ fontSize: '1.6rem' }}>
                🎧
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p>Posłuchaj odpowiedzi lekarza</p>
                <audio controls preload="none" src={post.audio} style={{ width: '100%' }}>
                  Twoja przeglądarka nie odtwarza nagrań audio.
                </audio>
              </div>
            </div>
          ) : null}

          <DepthToggle short={short} full={full} />

          {post.redFlags && (
            <div className="redflag-box" style={{ marginTop: '2rem' }}>
              <h3>Nie czekaj z wizytą, gdy pojawi się</h3>
              <ul>
                {post.redFlags.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          )}

          <div style={{ marginTop: '2.5rem' }}>
            <p className="signature">
              {doctor.firstName} {doctor.lastName}
            </p>
            <p className="muted" style={{ fontSize: '0.9rem' }}>
              {doctor.specialties.join(', ')}
            </p>
          </div>
        </div>

        <aside>
          {post.tool && (
            <div className="card" style={{ borderColor: 'var(--accent)' }}>
              <h3 style={{ fontSize: '1.1rem' }}>{post.tool.label}</h3>
              <p className="muted" style={{ fontSize: '0.95rem' }}>
                {post.tool.text}
              </p>
              <Link className="btn btn-primary" href={post.tool.href}>
                Otwórz
              </Link>
            </div>
          )}
          {post.relatedOrgans && (
            <div className="card">
              <h3 style={{ fontSize: '1.1rem' }}>Zobacz w Atlasie ciała</h3>
              <ul className="connections">
                {post.relatedOrgans.map((o) => {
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
            <h3 style={{ fontSize: '1.1rem' }}>Chcesz skonsultować się osobiście?</h3>
            <p className="muted" style={{ fontSize: '0.95rem' }}>
              Wpis to ogólna informacja. Ocenę Twojej sytuacji może przeprowadzić tylko lekarz w trakcie wizyty.
            </p>
            <a className="btn btn-primary" href={doctor.bookingUrl} target="_blank" rel="noopener noreferrer">
              Umów wizytę
            </a>
          </div>
        </aside>
      </div>
    </article>
  );
}
