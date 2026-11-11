import type { Metadata } from 'next';
import Link from 'next/link';
import GlossaryExplorer from '@/components/glossary/GlossaryExplorer';
import ReviewNote from '@/components/ReviewNote';
import { doctorFullName } from '@/lib/content/doctor';

export const metadata: Metadata = {
  title: 'Co znaczy w moim opisie? Słownik RTG, tomografii i spirometrii',
  description:
    'Wklej fragment opisu RTG lub tomografii klatki piersiowej albo wyniku spirometrii – wyjaśnimy trudne słowa prostym językiem. Bez wysyłania danych.',
};

export default function GlossaryPage() {
  return (
    <div className="container">
      <header className="page-head narrow">
        <span className="eyebrow">Słownik</span>
        <h1>Co znaczy w moim opisie?</h1>
        <p className="lead">
          Odebrałeś wynik RTG, tomografii albo spirometrii i nie rozumiesz słów w opisie? Wklej fragment – podświetlimy
          trudne terminy i wyjaśnimy je prostym językiem. Słownik przygotował {doctorFullName}.
        </p>
        <ReviewNote compact />
      </header>

      <GlossaryExplorer />

      <section className="section-tight">
        <div className="cards-3">
          <div className="card">
            <h3>Wynik to nie diagnoza</h3>
            <p className="muted" style={{ margin: 0 }}>
              Opis badania to obraz tego, co widać. Rozpoznanie stawia lekarz, łącząc opis z objawami, badaniem i historią
              choroby.
            </p>
          </div>
          <div className="card">
            <h3>Nie zwlekaj z omówieniem</h3>
            <p className="muted">
              Pokaż opis lekarzowi, który zlecił badanie. Przygotuj pytania – pomoże Ci w tym Teczka na wizytę.
            </p>
            <Link href="/teczka">Przygotuj Teczkę →</Link>
          </div>
          <div className="card">
            <h3>Zmiany w płucach?</h3>
            <p className="muted">Sprawdź, czym zajmuje się pulmonolog i kiedy warto się do niego zgłosić.</p>
            <Link href="/specjalisci/pulmonolog">Kim jest pulmonolog →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
