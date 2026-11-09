import type { Metadata } from 'next';
import Link from 'next/link';
import BreathingTrainer from '@/components/BreathingTrainer';

export const metadata: Metadata = {
  title: 'Trener oddechu – ćwiczenia oddechowe krok po kroku',
  description:
    'Oddychaj w rytmie animowanych płuc: oddech przeponowy, oddech przez zasznurowane usta przy POChP i spokojny oddech na stres.',
};

export default function BreathPage() {
  return (
    <div className="container">
      <header className="page-head narrow">
        <span className="eyebrow">Trener oddechu</span>
        <h1>Oddychaj w rytmie płuc</h1>
        <p className="lead">
          Wybierz ćwiczenie, naciśnij „Start” i oddychaj razem z animacją. Kilka minut dziennie pomaga lepiej
          wykorzystać przeponę, łagodzi duszność wysiłkową i wycisza.
        </p>
      </header>

      <BreathingTrainer />

      <section className="section-tight">
        <div className="cards-3">
          <div className="card">
            <h3>Dlaczego przepona?</h3>
            <p className="muted">
              Przepona wykonuje większość pracy przy spokojnym oddechu. Gdy oddychamy „górą”, męczą się mięśnie szyi i
              ramion, a oddech staje się płytki.
            </p>
            <Link href="/atlas/przepona">Jak działa przepona →</Link>
          </div>
          <div className="card">
            <h3>Przy POChP</h3>
            <p className="muted">
              Oddech przez zasznurowane usta spowalnia wydech i pomaga opróżnić płuca z powietrza – dzięki temu łatwiej
              zrobić kolejny wdech.
            </p>
            <Link href="/czym-sie-rozni/astma-czy-pochp">Astma czy POChP? →</Link>
          </div>
          <div className="card">
            <h3>Ćwiczenia to nie leczenie</h3>
            <p className="muted">
              Trener nie zastępuje leków ani rehabilitacji oddechowej prowadzonej przez fizjoterapeutę. Zapytaj lekarza,
              które ćwiczenia są najlepsze dla Ciebie.
            </p>
            <Link href="/lekarz">Umów konsultację →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
