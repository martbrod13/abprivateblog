import type { Metadata } from 'next';
import Link from 'next/link';
import { AIR_ADVICE, AIR_LEVELS, getAirReport, worstStation } from '@/lib/air';
import { doctorFullName } from '@/lib/content/doctor';
import ReviewNote from '@/components/ReviewNote';

export const revalidate = 1800;

export const metadata: Metadata = {
  title: 'Czym dziś oddychasz? Jakość powietrza na Śląsku',
  description:
    'Aktualna jakość powietrza w Katowicach, Sosnowcu, Będzinie, Dąbrowie Górniczej i Piekarach Śląskich z oficjalnych stacji GIOŚ – z radami pulmonologa.',
};

function formatTime(s: string | null): string {
  if (!s) return '';
  const m = s.match(/(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
  return m ? `${m[3]}.${m[2]}, godz. ${m[4]}:${m[5]}` : s;
}

export default async function AirPage() {
  const report = await getAirReport();
  const worst = worstStation(report);
  const advice = worst?.index ? AIR_ADVICE[worst.index.value] : null;

  return (
    <div className="container">
      <header className="page-head narrow">
        <span className="eyebrow">Powietrze</span>
        <h1>Czym dziś oddychasz?</h1>
        <p className="lead">
          Aktualna jakość powietrza w miastach, w których przyjmuje {doctorFullName}. Dane z oficjalnych stacji
          pomiarowych Głównego Inspektoratu Ochrony Środowiska, odświeżane co pół godziny.
        </p>
      </header>

      {!report.ok ? (
        <div className="card">
          <h2 style={{ fontSize: '1.4rem' }}>Dane chwilowo niedostępne</h2>
          <p className="muted" style={{ margin: 0 }}>
            Nie udało się pobrać pomiarów z GIOŚ. Aktualną mapę znajdziesz na stronie{' '}
            <a href="https://powietrze.gios.gov.pl/pjp/current" target="_blank" rel="noopener noreferrer">
              powietrze.gios.gov.pl
            </a>
            .
          </p>
        </div>
      ) : (
        <>
          {worst?.index && advice && (
            <section
              className="air-advice"
              style={{ borderColor: worst.index.color, background: worst.index.soft }}
              aria-live="polite"
            >
              <div>
                <small>Najgorszy odczyt w regionie</small>
                <h2 style={{ color: worst.index.color }}>{worst.index.name}</h2>
                <p className="muted" style={{ margin: 0 }}>
                  {worst.name}
                </p>
              </div>
              <div className="air-advice-text">
                <p>
                  <strong>Dla wszystkich:</strong> {advice.everyone}
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Astma, POChP, choroby serca, seniorzy i dzieci:</strong> {advice.sensitive}
                </p>
              </div>
            </section>
          )}

          <div className="air-grid">
            {report.stations.map((s) => (
              <article key={s.id} className="card air-card">
                <div className="air-card-head">
                  <div>
                    <h3>{s.city}</h3>
                    <p className="muted">{s.street ?? s.name}</p>
                  </div>
                  <span
                    className="air-badge"
                    style={{ background: s.index?.color ?? '#9aa5a8' }}
                    title="Ogólny indeks jakości powietrza"
                  >
                    {s.index?.name ?? 'brak danych'}
                  </span>
                </div>
                <dl className="air-values">
                  <div>
                    <dt>PM10</dt>
                    <dd>
                      {s.pm10Value !== null ? `${s.pm10Value} µg/m³` : '—'}
                      {s.pm10 && <i style={{ background: s.pm10.color }} title={s.pm10.name} />}
                    </dd>
                  </div>
                  <div>
                    <dt>PM2,5</dt>
                    <dd>
                      {s.pm25Value !== null ? `${s.pm25Value} µg/m³` : '—'}
                      {s.pm25 && <i style={{ background: s.pm25.color }} title={s.pm25.name} />}
                    </dd>
                  </div>
                </dl>
                {s.measuredAt && <p className="air-time">Pomiar: {formatTime(s.measuredAt)}</p>}
              </article>
            ))}
          </div>
        </>
      )}

      <section className="section-tight">
        <h2>Co oznaczają kolory</h2>
        <div className="air-legend">
          {AIR_LEVELS.map((l) => (
            <div key={l.value} style={{ borderColor: l.color, background: l.soft }}>
              <strong style={{ color: l.color }}>{l.name}</strong>
              <span>{AIR_ADVICE[l.value].everyone}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-tight">
        <div className="cards-2">
          <div className="card">
            <h3>Dlaczego pyły szkodzą płucom?</h3>
            <p className="muted">
              Najdrobniejsze pyły (PM2,5) docierają aż do pęcherzyków płucnych, a część przenika do krwi. Nasilają
              objawy astmy i POChP, sprzyjają infekcjom dróg oddechowych i obciążają serce.
            </p>
            <Link href="/atlas/pluca">Jak działają płuca →</Link>
          </div>
          <div className="card">
            <h3>W smogowy dzień</h3>
            <ul className="muted" style={{ paddingLeft: '1.1rem', marginBottom: 0 }}>
              <li>przenieś trening do domu – np. ćwiczenia z Trenera oddechu</li>
              <li>nie wietrz mieszkania w godzinach największego zanieczyszczenia</li>
              <li>osoby chorujące przewlekle: miej przy sobie lek ratunkowy</li>
              <li>gdy duszność narasta – sprawdź w Kompasie, co zrobić</li>
            </ul>
          </div>
        </div>
        <ReviewNote compact />
        <p className="muted" style={{ fontSize: '0.85rem' }}>
          Źródło danych: Główny Inspektorat Ochrony Środowiska (powietrze.gios.gov.pl). Dane bieżące nie są
          weryfikowane i mogą ulec zmianie.
        </p>
      </section>
    </div>
  );
}
