import Link from 'next/link';
import AtlasExplorer from '@/components/atlas/AtlasExplorer';
import SearchBox from '@/components/SearchBox';
import UrgencyScale from '@/components/UrgencyScale';
import JsonLd from '@/components/JsonLd';
import DoctorPortrait from '@/components/DoctorPortrait';
import AirStrip from '@/components/AirStrip';
import { symptoms, regions } from '@/lib/content/symptoms';
import { firstAid } from '@/lib/content/firstaid';
import { comparisons } from '@/lib/content/comparisons';
import { posts } from '@/lib/content/posts';
import { doctor, doctorFullName } from '@/lib/content/doctor';
import { site } from '@/lib/site';

// pasek jakości powietrza odświeża się co 30 minut
export const revalidate = 1800;

export default function HomePage() {
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const cities = Array.from(new Set(doctor.places.map((p) => p.city)));

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: site.name,
          url: site.url,
          inLanguage: 'pl',
          author: { '@type': 'Physician', name: `${doctor.firstName} ${doctor.lastName}` },
        }}
      />

      <AtlasExplorer
        layout="hero"
        intro={
          <>
            <span className="eyebrow">
              {doctorFullName} · {doctor.specialties.join(' i ').toLowerCase()}
            </span>
            <h1>
              Co Ci dolega?
              <br />
              Powiem Ci, <em>do kogo iść</em>.
            </h1>
            <p className="lead">
              Wpisz objaw albo wybierz go poniżej – dowiesz się, od kogo zacząć, którzy specjaliści się tym zajmują i
              jak przygotować się do wizyty. Obok możesz obrócić model ciała i zobaczyć, jak działają narządy.
            </p>
            <div className="hero-search">
              <p className="eyebrow" style={{ display: 'block', marginBottom: '0.6rem' }}>
                Co się dzieje?
              </p>
              <SearchBox />
              <div className="hero-tiles">
                {['kaszel', 'dusznosc', 'bol-w-klatce', 'bol-brzucha', 'bol-glowy', 'chrapanie-bezdechy'].map((slug) => {
                  const s = symptoms.find((x) => x.slug === slug);
                  return s ? (
                    <Link key={slug} href={`/do-kogo/${slug}`} className="tile-link">
                      {s.name}
                    </Link>
                  ) : null;
                })}
                <Link href="/do-kogo" className="tile-link" style={{ fontWeight: 700 }}>
                  Wszystkie objawy →
                </Link>
              </div>
              <AirStrip />
            </div>
          </>
        }
        gridTitle="Ciało od środka"
        gridLead="Kliknij narząd – rozwiną się najważniejsze informacje: co robi, z czym współpracuje, jak o niego dbać i kiedy nie czekać z wizytą."
      />

      <section className="section band">
        <div className="container home-dokogo">
          <div>
            <span className="eyebrow">Do kogo z tym?</span>
            <h2>Gdzie boli? Zacznij od miejsca</h2>
            <p className="muted" style={{ maxWidth: '52ch' }}>
              Wybierz część ciała, a zobaczysz objawy z tej okolicy – z pierwszym krokiem, właściwymi specjalistami,
              informacją o skierowaniu i pytaniami, które zada lekarz.
            </p>
            <div className="tag-row" style={{ gap: '0.6rem' }}>
              <Link href="/do-kogo" className="btn btn-primary">
                Otwórz przewodnik
              </Link>
              <Link href="/specjalisci" className="btn btn-ghost">
                Kim jest który specjalista?
              </Link>
              <Link href="/sciezka-pacjenta" className="btn btn-ghost">
                Jak działa NFZ
              </Link>
            </div>
            <Link href="/slownik" className="air-strip">
              <span aria-hidden="true">📄</span>
              <span>
                <strong>Odebrałeś wynik RTG lub TK?</strong> Wklej opis – wyjaśnimy trudne słowa
              </span>
              <span className="air-strip-more">Słownik →</span>
            </Link>
          </div>
          <div className="region-links">
            {regions.map((r) => (
              <Link key={r.id} href={`/do-kogo?obszar=${r.id}`}>
                <span aria-hidden="true">{r.icon}</span> {r.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow" style={{ color: 'var(--red)' }}>
                Pierwsza pomoc
              </span>
              <h2 style={{ margin: 0 }}>Nie bój się pomóc. Zapamiętaj hasło.</h2>
            </div>
            <Link href="/pierwsza-pomoc" className="btn btn-primary" style={{ background: 'var(--red)' }}>
              Wszystkie sytuacje i quiz
            </Link>
          </div>
          <div className="aid-grid">
            {firstAid
              .filter((a) => ['nie-oddycha', 'zadlawienie', 'udar', 'oparzenie', 'napad-astmy', 'jak-dzwonic-112'].includes(a.slug))
              .map((a) => (
                <Link key={a.slug} href={`/pierwsza-pomoc/${a.slug}`} className="aid-card" style={{ borderTopColor: a.color }}>
                  <span className="aid-icon" aria-hidden="true">
                    {a.icon}
                  </span>
                  <strong>{a.title}</strong>
                  <span className="aid-hook" style={{ color: a.color }}>
                    {a.hook}
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Trzy pytania, z którymi przychodzą pacjenci</span>
              <h2 style={{ margin: 0 }}>Od objawu do właściwych drzwi</h2>
            </div>
          </div>
          <div className="cards-3">
            <Link href="/kompas" className="card pillar">
              <span className="pillar-num">01</span>
              <h3>Jak pilne to jest?</h3>
              <p>Kilka pytań i wiesz, czy dzwonić na 112, jechać na SOR, iść do lekarza rodzinnego czy zostać w domu.</p>
              <span className="link-arrow">Otwórz Kompas →</span>
            </Link>
            <Link href="/do-kogo" className="card pillar">
              <span className="pillar-num">02</span>
              <h3>Do kogo z tym?</h3>
              <p>Od objawu do właściwego lekarza: pierwszy krok, specjaliści, skierowanie i pytania, które padną na wizycie.</p>
              <span className="link-arrow">Otwórz przewodnik →</span>
            </Link>
            <Link href="/czym-sie-rozni" className="card pillar">
              <span className="pillar-num">03</span>
              <h3>Czym to się różni?</h3>
              <p>Kaszel suchy czy mokry, przeziębienie czy grypa, astma czy POChP – porównania obok siebie.</p>
              <span className="link-arrow">Zobacz porównania →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section band-dark">
        <div className="container cards-3" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow" style={{ color: 'var(--glow)' }}>
              Śląsk i płuca
            </span>
            <h2>Czym dziś oddychasz?</h2>
            <p className="muted" style={{ maxWidth: '52ch' }}>
              Jakość powietrza w Katowicach, Sosnowcu, Będzinie i Piekarach Śląskich na żywo, z oficjalnych stacji GIOŚ –
              i konkretna rada pulmonologa: kiedy ograniczyć wysiłek, a kiedy śmiało wyjść na spacer.
            </p>
            <Link href="/powietrze" className="btn btn-primary">
              Sprawdź powietrze
            </Link>
          </div>
          <div>
            <span className="eyebrow" style={{ color: 'var(--glow)' }}>
              Trener oddechu
            </span>
            <h2>Oddychaj w rytmie płuc</h2>
            <p className="muted" style={{ maxWidth: '52ch' }}>
              Animowane płuca prowadzą Cię przez ćwiczenie: oddech przeponowy, oddech przez zasznurowane usta przy POChP
              i spokojny oddech na stres.
            </p>
            <Link href="/oddech" className="btn btn-light">
              Zacznij ćwiczenie
            </Link>
          </div>
          <div>
            <span className="eyebrow" style={{ color: 'var(--glow)' }}>
              Inhalatory
            </span>
            <h2>Czy dobrze używasz inhalatora?</h2>
            <p className="muted" style={{ maxWidth: '52ch' }}>
              Wybierz swój typ inhalatora, przejdź instrukcję krok po kroku, przećwicz tempo wdechu i sprawdź, czy nie
              popełniasz najczęstszych błędów.
            </p>
            <Link href="/inhalatory" className="btn btn-light">
              Sprawdź technikę
            </Link>
          </div>
        </div>
        <div className="container" style={{ marginTop: '2rem' }}>
          <Link href="/palenie" className="air-strip" style={{ marginTop: 0 }}>
            <span aria-hidden="true">🚭</span>
            <span>
              <strong>Palenie i płuca:</strong> czy zrobić spirometrię? Licznik po rzuceniu palenia i bezpłatna pomoc
            </span>
            <span className="air-strip-more">Sprawdź →</span>
          </Link>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Kolory pilności</span>
              <h2 style={{ margin: 0 }}>Jeden system na całej stronie</h2>
            </div>
            <p className="muted">
              Każdy wynik Kompasu i każda karta objawów ma swój kolor. Czerwony zawsze znaczy jedno: nie czekaj, dzwoń na
              112.
            </p>
          </div>
          <UrgencyScale />
          <div style={{ marginTop: '1.5rem' }}>
            <Link href="/kompas" className="btn btn-primary">
              Sprawdź, co zrobić teraz
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Czym to się różni?</span>
              <h2 style={{ margin: 0 }}>Podobne objawy, różne sprawy</h2>
            </div>
            <Link href="/czym-sie-rozni" className="btn btn-ghost">
              Wszystkie porównania
            </Link>
          </div>
          <div className="cards-3">
            {comparisons.slice(0, 3).map((c) => (
              <Link key={c.slug} href={`/czym-sie-rozni/${c.slug}`} className="card post-card">
                <span className={`chip chip-level-${c.level}`} style={{ alignSelf: 'flex-start' }}>
                  {c.level === 'podstawy' ? 'Podstawy' : 'Dla dociekliwych'}
                </span>
                <div className="versus">
                  <span>{c.a}</span>
                  <i>czy</i>
                  <span>{c.b}</span>
                </div>
                <span className="link-arrow">Porównaj →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Z gabinetu</span>
              <h2 style={{ margin: 0 }}>Pacjent pyta, lekarz odpowiada</h2>
            </div>
            <Link href="/z-gabinetu" className="btn btn-ghost">
              Wszystkie wpisy
            </Link>
          </div>
          <div className="cards-3">
            {latest.map((p) => (
              <Link key={p.slug} href={`/z-gabinetu/${p.slug}`} className="card post-card">
                <blockquote>„{p.question}”</blockquote>
                <h3>{p.title}</h3>
                <span className="link-arrow">Czytaj →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-dark">
        <div className="container doctor-hero" style={{ padding: 0 }}>
          <DoctorPortrait />
          <div>
            <span className="eyebrow" style={{ color: 'var(--glow)' }}>
              O lekarzu
            </span>
            <h2>{doctorFullName}</h2>
            <p className="muted">{doctor.specialties.join(' · ')}</p>
            <p style={{ maxWidth: '58ch' }}>{doctor.intro}</p>
            <p className="muted">Przyjmuje: {cities.join(', ')}.</p>
            <div className="tag-row" style={{ gap: '0.6rem', marginTop: '1.2rem' }}>
              <a className="btn btn-primary" href={doctor.bookingUrl} target="_blank" rel="noopener noreferrer">
                Umów wizytę
              </a>
              <Link className="btn btn-light" href="/lekarz">
                Profil i adresy gabinetów
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card" style={{ display: 'grid', gap: '0.6rem', textAlign: 'center', padding: '2.5rem 1.5rem' }}>
            <span className="eyebrow">Teczka na wizytę</span>
            <h2 style={{ margin: 0 }}>Przyjdź do lekarza przygotowany</h2>
            <p className="muted" style={{ margin: '0 auto', maxWidth: '56ch' }}>
              Objawy, leki, pytania i kalkulator paczkolat – w jednej kartce do wydrukowania. Nic nie jest wysyłane ani
              zapisywane.
            </p>
            <div>
              <Link href="/teczka" className="btn btn-primary">
                Przygotuj Teczkę
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
