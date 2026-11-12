import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { firstAid, getAid } from '@/lib/content/firstaid';
import EmergencyMode from '@/components/firstaid/EmergencyMode';
import CprMetronome from '@/components/firstaid/CprMetronome';
import ReviewNote, { ReviewedBadge } from '@/components/ReviewNote';
import ReadAloud from '@/components/ReadAloud';
import OfflineReady from '@/components/pwa/OfflineReady';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return firstAid.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getAid(slug);
  if (!a) return {};
  return { title: `${a.title} – pierwsza pomoc krok po kroku`, description: `${a.short} Zapamiętaj: ${a.hook}. ${a.remember}` };
}

export default async function AidPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const a = getAid(slug);
  if (!a) notFound();
  const related = (a.related ?? []).map((r) => getAid(r)).filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <article className="container" id="czytaj">
      <header className="page-head narrow">
        <nav className="breadcrumbs" aria-label="Okruszki">
          <Link href="/pierwsza-pomoc">Pierwsza pomoc</Link> / {a.title}
        </nav>
        <span className="aid-icon-lg" aria-hidden="true">
          {a.icon}
        </span>
        <h1>{a.title}</h1>
        <p className="lead">{a.short}</p>
        {a.reviewed ? <ReviewedBadge /> : <ReviewNote compact />}
      </header>

      <section className="memory-card" style={{ borderColor: a.color }}>
        <span className="eyebrow" style={{ color: a.color }}>
          Zapamiętaj
        </span>
        <p className="memory-hook" style={{ color: a.color }}>
          {a.hook}
        </p>
        {a.hookParts && (
          <div className="hook-parts light">
            {a.hookParts.map((p) => (
              <div key={p.key}>
                <strong style={{ color: a.color }}>{p.key}</strong>
                <span>{p.text}</span>
              </div>
            ))}
          </div>
        )}
        {a.call112 && (
          <a className="btn btn-primary" href="tel:112" style={{ background: 'var(--red)', marginTop: '1rem' }}>
            📞 Najpierw: 112
          </a>
        )}
      </section>

      <div className="tag-row" style={{ gap: '0.6rem', margin: '1.5rem 0' }}>
        <EmergencyMode aid={a} />
        <ReadAloud targetId="czytaj" />
      </div>

      <div className="article-grid">
        <div>
          <h2 style={{ marginTop: 0 }}>Jak rozpoznać</h2>
          <ul className="does-list">
            {a.recognize.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          <h2>Co robić – krok po kroku</h2>
          <ol className="aid-steps">
            {a.steps.map((s, i) => (
              <li key={s.title}>
                <span className="aid-step-num" style={{ background: a.color }}>
                  {i + 1}
                </span>
                <div>
                  <h3>
                    <span aria-hidden="true">{s.icon}</span> {s.title}
                  </h3>
                  <p>{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          {a.metronome && (
            <section className="card" style={{ marginTop: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', marginTop: 0 }}>Poczuj tempo uciśnięć</h2>
              <CprMetronome compressions={a.slug === 'dziecko-nie-oddycha' ? 15 : 30} />
            </section>
          )}

          <div className="redflag-box" style={{ marginTop: '1.8rem' }}>
            <h3>Czego nie robić</h3>
            <ul>
              {a.dont.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>

          <p className="remember-line">💡 {a.remember}</p>
        </div>

        <aside>
          <div className="card">
            <h3 style={{ fontSize: '1.1rem' }}>Sprawdź, czy zapamiętałeś</h3>
            <p className="muted" style={{ fontSize: '0.95rem' }}>
              Zrób krótki quiz ze scenkami – tak wiedza zostaje w głowie na dłużej.
            </p>
            <Link className="btn btn-ghost" href="/pierwsza-pomoc#quiz">
              Quiz „Co robisz?”
            </Link>
          </div>
          {related.length > 0 && (
            <div className="card">
              <h3 style={{ fontSize: '1.1rem' }}>Może się przydać</h3>
              <ul style={{ paddingLeft: '1.1rem', margin: 0 }}>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/pierwsza-pomoc/${r.slug}`}>
                      {r.icon} {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem' }}>Ściągawka na lodówkę</h3>
            <p className="muted" style={{ fontSize: '0.95rem' }}>
              Wszystkie hasła na jednej kartce do wydrukowania.
            </p>
            <Link className="btn btn-ghost" href="/pierwsza-pomoc/sciagawka">
              Otwórz ściągawkę
            </Link>
          </div>
        </aside>
      </div>

      <p className="muted" style={{ fontSize: '0.85rem', marginTop: '2rem' }}>
        Na podstawie wytycznych Europejskiej Rady Resuscytacji (ERC 2021).{' '}
        {a.category === 'dzieci' ? 'Karta dotyczy dzieci i niemowląt.' : 'Dotyczy dorosłych – u dzieci część zasad jest inna.'} Strona nie
        zastępuje kursu pierwszej pomocy.
      </p>
      <OfflineReady silent />
    </article>
  );
}
