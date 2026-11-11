import type { Metadata } from 'next';
import Link from 'next/link';
import { specialists, noReferralExtra } from '@/lib/content/specialists';
import { site } from '@/lib/site';
import ReviewNote from '@/components/ReviewNote';
import ReadAloud from '@/components/ReadAloud';

export const metadata: Metadata = {
  title: 'Ścieżka pacjenta – jak dostać się do lekarza na NFZ',
  description:
    'Od lekarza rodzinnego do specjalisty: skierowania i e-skierowania, specjaliści bez skierowania, kolejki, centralna e-rejestracja, nocna i świąteczna opieka.',
};

// Stan na 2026 r. – przed publikacją sprawdź, czy nic się nie zmieniło.

export default function PatientPathPage() {
  const free = specialists.filter((s) => !s.referral && s.slug !== 'lekarz-rodzinny');
  return (
    <div className="container" id="czytaj">
      <header className="page-head narrow">
        <nav className="breadcrumbs" aria-label="Okruszki">
          <Link href="/do-kogo">Do kogo z tym?</Link> / Ścieżka pacjenta
        </nav>
        <span className="eyebrow">Ścieżka pacjenta</span>
        <h1>Jak dostać się do lekarza – krok po kroku</h1>
        <p className="lead">
          System ochrony zdrowia bywa zagmatwany. Oto droga, którą najczęściej przechodzi pacjent na NFZ – z
          podpowiedziami, jak zaoszczędzić czas.
        </p>
        <ReviewNote compact />
        <ReadAloud targetId="czytaj" />
      </header>

      <ol className="path">
        <li className="path-step path-red">
          <div className="path-num">1</div>
          <div>
            <h2>Czy to pilne?</h2>
            <p>
              W stanie zagrożenia życia nie szukasz przychodni – dzwonisz na <a href="tel:112">112</a>. Gdy nie masz
              pewności, sprawdź w <Link href="/kompas">Kompasie</Link>. W nocy, w weekendy i święta działa nocna i
              świąteczna opieka zdrowotna – adres najbliższego punktu podpowie infolinia NFZ{' '}
              <a href={`tel:${site.tipPhone.replace(/\s/g, '')}`}>{site.tipPhone}</a>.
            </p>
          </div>
        </li>
        <li className="path-step">
          <div className="path-num">2</div>
          <div>
            <h2>Lekarz rodzinny (POZ)</h2>
            <p>
              To pierwszy kontakt w prawie każdej sprawie. Potrzebujesz złożonej deklaracji w wybranej przychodni.
              Lekarz rodzinny może zlecić ponad 100 badań na NFZ – m.in. morfologię, badanie moczu, EKG, RTG i USG – więc
              wiele spraw kończy się na tym etapie.
            </p>
            <p className="path-tip">💡 Weź na wizytę listę leków i wcześniejsze wyniki – oszczędzisz czas sobie i lekarzowi.</p>
          </div>
        </li>
        <li className="path-step">
          <div className="path-num">3</div>
          <div>
            <h2>Skierowanie do specjalisty</h2>
            <p>
              Jeśli potrzebny jest specjalista, lekarz wystawi e-skierowanie. Dostaniesz je na Internetowe Konto Pacjenta
              (pacjent.gov.pl, aplikacja mojeIKP) albo jako 4-cyfrowy kod, który razem z numerem PESEL podajesz przy
              rejestracji. Skierowanie wystawione prywatnie nie zawsze uprawnia do wizyty na NFZ – zapytaj o to lekarza.
            </p>
          </div>
        </li>
        <li className="path-step">
          <div className="path-num">4</div>
          <div>
            <h2>Zapis i kolejka</h2>
            <p>
              Ze skierowaniem możesz zapisać się do dowolnej poradni z umową z NFZ w całej Polsce. Gdzie jest najkrótsza
              kolejka, sprawdzisz w wyszukiwarce{' '}
              <a href="https://terminyleczenia.nfz.gov.pl/" target="_blank" rel="noopener noreferrer">
                Terminy leczenia NFZ
              </a>
              . Na niektóre świadczenia – m.in. pierwszą wizytę u kardiologa, mammografię i cytologię – można umówić się
              też przez centralną e-rejestrację na pacjent.gov.pl.
            </p>
            <p className="path-tip">💡 Jeśli nie możesz przyjść, odwołaj wizytę – ktoś inny skorzysta z terminu.</p>
          </div>
        </li>
        <li className="path-step">
          <div className="path-num">5</div>
          <div>
            <h2>Wizyta u specjalisty</h2>
            <p>
              Zabierz skierowanie (lub kod), wyniki badań, listę leków i zapisane pytania. Pomoże Ci w tym{' '}
              <Link href="/teczka">Teczka na wizytę</Link>. Jeśli specjalista obejmie Cię stałą opieką, kolejne wizyty
              zwykle nie wymagają nowego skierowania.
            </p>
          </div>
        </li>
      </ol>

      <section className="section-tight">
        <div className="cards-2">
          <div className="card">
            <h2 style={{ fontSize: '1.5rem' }}>Bez skierowania na NFZ</h2>
            <p className="muted">Do tych lekarzy i specjalistów zapiszesz się bez wizyty u lekarza rodzinnego:</p>
            <ul className="helps-list">
              {free.map((s) => (
                <li key={s.slug}>
                  <Link href={`/specjalisci/${s.slug}`}>{s.name.split(' (')[0]}</Link>
                </li>
              ))}
              {noReferralExtra.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <p className="muted" style={{ fontSize: '0.88rem', marginTop: '0.9rem', marginBottom: 0 }}>
              Psycholog, optometrysta i lekarz medycyny sportowej dołączyli do tej listy we wrześniu 2025 r.
            </p>
          </div>
          <div className="card">
            <h2 style={{ fontSize: '1.5rem' }}>Prywatnie czy na NFZ?</h2>
            <ul style={{ paddingLeft: '1.1rem' }} className="muted">
              <li>Na prywatną wizytę u specjalisty zwykle nie potrzebujesz skierowania.</li>
              <li>Niektóre badania obrazowe (np. RTG, tomografia) wymagają skierowania od lekarza także wtedy, gdy płacisz za nie sam.</li>
              <li>Wyniki z prywatnej wizyty możesz pokazać lekarzowi na NFZ – warto je zachować.</li>
            </ul>
            <Link href="/do-kogo">Wróć do wyszukiwarki objawów →</Link>
          </div>
        </div>
        <p className="muted" style={{ fontSize: '0.85rem', marginTop: '1rem' }}>
          Zasady dotyczą świadczeń finansowanych przez NFZ (stan na 2026 r.). Szczegóły i wyjątki znajdziesz na pacjent.gov.pl.
        </p>
      </section>
    </div>
  );
}
