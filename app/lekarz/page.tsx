import type { Metadata } from 'next';
import Link from 'next/link';
import { doctor, doctorFullName } from '@/lib/content/doctor';
import { posts } from '@/lib/content/posts';
import { site } from '@/lib/site';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = {
  title: `${doctorFullName} – pulmonolog i internista`,
  description: `${doctorFullName} – pulmonolog i internista. Przyjmuje w Będzinie, Sosnowcu, Katowicach i Piekarach Śląskich.`,
};

function mapsUrl(q: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export default function DoctorPage() {
  const initials = `${doctor.firstName[0]}${doctor.lastName[0]}`;
  return (
    <div className="container">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Physician',
          name: `${doctor.firstName} ${doctor.lastName}`,
          medicalSpecialty: ['Pulmonary', 'InternalMedicine'],
          url: `${site.url}/lekarz`,
          sameAs: [doctor.bookingUrl],
          address: doctor.places.map((p) => ({
            '@type': 'PostalAddress',
            streetAddress: p.street,
            postalCode: p.postal,
            addressLocality: p.city,
            addressCountry: 'PL',
          })),
        }}
      />

      <section className="doctor-hero">
        {/* TODO: zamień na prawdziwe zdjęcie taty, np. <Image src="/tata.jpg" ... /> */}
        <div className="portrait" aria-hidden="true">
          {initials}
          <small>miejsce na zdjęcie</small>
        </div>
        <div>
          <span className="eyebrow">O lekarzu</span>
          <h1>
            {doctor.title} {doctor.firstName}
            <br />
            {doctor.lastName}
          </h1>
          <div className="tag-row" style={{ marginBottom: '1.2rem' }}>
            {doctor.specialties.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
            {doctor.pwzConfirmed && <span className="chip">Nr PWZ {doctor.pwz}</span>}
          </div>
          <p className="lead">{doctor.intro}</p>
          {doctor.about.map((a) => (
            <p key={a} className="muted">
              {a}
            </p>
          ))}
          <div className="tag-row" style={{ gap: '0.6rem', marginTop: '1.5rem' }}>
            <a className="btn btn-primary" href={doctor.bookingUrl} target="_blank" rel="noopener noreferrer">
              Umów wizytę przez ZnanyLekarz
            </a>
            {doctor.onlineConsultations && (
              <a className="btn btn-ghost" href={doctor.bookingUrl} target="_blank" rel="noopener noreferrer">
                Konsultacja online
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <h2>Z czym można się zgłosić</h2>
        <ul className="helps-list">
          {doctor.helpsWith.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </section>

      <section className="section-tight">
        <div className="section-head">
          <div>
            <span className="eyebrow">Gdzie przyjmuję</span>
            <h2 style={{ margin: 0 }}>Gabinety i szpital</h2>
          </div>
          <p className="muted">Terminy wizyt i aktualne godziny przyjęć sprawdzisz w kalendarzu ZnanyLekarz.</p>
        </div>
        <div className="places">
          {doctor.places.map((p) => (
            <div className="card place" key={p.street}>
              <span className="chip" style={{ marginBottom: '0.7rem' }}>
                {p.kind}
              </span>
              <h3>{p.name}</h3>
              <address>
                {p.street}
                <br />
                {p.postal} {p.city}
              </address>
              {p.note && (
                <p className="muted" style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
                  {p.note}
                </p>
              )}
              <div className="place-actions">
                <a
                  className="btn btn-ghost"
                  href={mapsUrl(`${p.street}, ${p.postal} ${p.city}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Pokaż na mapie
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-tight">
        <div className="card" style={{ display: 'grid', gap: '0.5rem' }}>
          <h2 style={{ fontSize: '1.6rem' }}>Przed wizytą</h2>
          <p className="muted" style={{ margin: 0 }}>
            Przygotuj listę leków, wcześniejsze wyniki (RTG, tomografia, spirometria) i zapisz pytania. Pomoże Ci w tym
            Teczka na wizytę – z kalkulatorem paczkolat dla osób palących.
          </p>
          <div>
            <Link className="btn btn-primary" href="/teczka">
              Przygotuj Teczkę
            </Link>
          </div>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="section-tight">
          <h2>Najnowsze wpisy</h2>
          <div className="cards-3">
            {posts.slice(0, 3).map((p) => (
              <Link key={p.slug} href={`/z-gabinetu/${p.slug}`} className="card post-card">
                <blockquote>„{p.question}”</blockquote>
                <h3>{p.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
