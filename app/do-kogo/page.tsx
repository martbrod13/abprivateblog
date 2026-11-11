import type { Metadata } from 'next';
import Link from 'next/link';
import SymptomFinder from '@/components/dokogo/SymptomFinder';
import { doctorFullName } from '@/lib/content/doctor';

export const metadata: Metadata = {
  title: 'Do kogo z tym? Do jakiego lekarza iść z objawem',
  description:
    'Kliknij miejsce, które dolega, albo wpisz objaw. Dowiesz się, od kogo zacząć, którzy specjaliści się tym zajmują, czy potrzebne jest skierowanie i o co zapyta lekarz.',
};

const steps = [
  { n: '1', title: 'Sprawdź sygnały alarmowe', text: 'Każda karta zaczyna się od objawów, przy których nie czekasz – tylko dzwonisz na 112.' },
  { n: '2', title: 'Zobacz pierwszy krok', text: 'Najczęściej to lekarz rodzinny, który sam zleci badania. Czasem możesz iść od razu do specjalisty.' },
  { n: '3', title: 'Poznaj specjalistów', text: 'Jeden objaw może dotyczyć kilku lekarzy. Podpowiadamy, kiedy który jest właściwy.' },
  { n: '4', title: 'Przygotuj się do wizyty', text: 'Sprawdź, o co zapyta lekarz, i wypełnij Teczkę na wizytę.' },
];

export default function DoKogoPage() {
  return (
    <div className="container">
      <header className="page-head">
        <span className="eyebrow">Do kogo z tym?</span>
        <h1>
          Co Ci dolega?
          <br />
          Powiem Ci, do kogo iść.
        </h1>
        <p className="lead">
          Kliknij miejsce na ciele albo wpisz objaw. Przewodnik przygotowany przez {doctorFullName} podpowie, od kogo
          zacząć, kto się tym zajmuje i jak się przygotować. Nie stawia diagnozy – pomaga trafić do właściwych drzwi.
        </p>
      </header>

      <SymptomFinder />

      <section className="section-tight">
        <div className="howto">
          {steps.map((s) => (
            <div key={s.n} className="howto-step">
              <span>{s.n}</span>
              <strong>{s.title}</strong>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-tight">
        <div className="cards-3">
          <Link href="/specjalisci" className="card pillar">
            <span className="pillar-num">👩‍⚕️</span>
            <h3>Kim jest pulmonolog?</h3>
            <p>Karty specjalistów: czym się zajmują, z czym do nich iść, jak wygląda wizyta i czy potrzebne jest skierowanie.</p>
            <span className="link-arrow">Zobacz specjalistów →</span>
          </Link>
          <Link href="/sciezka-pacjenta" className="card pillar">
            <span className="pillar-num">🧭</span>
            <h3>Jak poruszać się po NFZ</h3>
            <p>Skierowania, e-rejestracja, kolejki, wizyty bez skierowania i to, co może zlecić lekarz rodzinny.</p>
            <span className="link-arrow">Ścieżka pacjenta →</span>
          </Link>
          <Link href="/kompas" className="card pillar">
            <span className="pillar-num">🚦</span>
            <h3>Nie wiesz, czy to pilne?</h3>
            <p>Kompas w kilku pytaniach podpowie, czy dzwonić na 112, jechać na SOR, czy umówić wizytę.</p>
            <span className="link-arrow">Otwórz Kompas →</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
