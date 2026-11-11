import type { Metadata } from 'next';
import Link from 'next/link';
import InhalerGuide from '@/components/inhalers/InhalerGuide';

export const metadata: Metadata = {
  title: 'Jak używać inhalatora? Instrukcja krok po kroku',
  description:
    'Wybierz swój typ inhalatora – aerozol, proszkowy, kapsułkowy lub „miękkiej mgiełki” – i sprawdź krok po kroku, jak go używać i jakich błędów unikać.',
};

export default function InhalersPage() {
  return (
    <div className="container">
      <header className="page-head narrow">
        <span className="eyebrow">Inhalatory</span>
        <h1>Lek działa tylko wtedy, gdy trafi do oskrzeli</h1>
        <p className="lead">
          Bardzo często duszność wraca nie dlatego, że lek nie działa, tylko przez drobne błędy w technice. Wybierz swój
          inhalator i przejdź instrukcję krok po kroku.
        </p>
      </header>

      <InhalerGuide />

      <section className="section-tight">
        <div className="cards-3">
          <div className="card">
            <h3>Zawsze obowiązuje ulotka</h3>
            <p className="muted" style={{ margin: 0 }}>
              Instrukcje opisują ogólne zasady dla typów urządzeń. Szczegóły – np. czy wstrząsać inhalatorem – sprawdź w
              ulotce swojego leku.
            </p>
          </div>
          <div className="card">
            <h3>Najczęstsze błędy</h3>
            <p className="muted">Przeczytaj wpis lekarza o błędach, które najczęściej widać w gabinecie.</p>
            <Link href="/z-gabinetu/bledy-przy-inhalatorze">Czytaj wpis →</Link>
          </div>
          <div className="card">
            <h3>Duszność mimo leków?</h3>
            <p className="muted">Sprawdź w Kompasie, jak pilna jest sytuacja i gdzie szukać pomocy.</p>
            <Link href="/kompas?sytuacja=dusznosc">Otwórz Kompas →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
