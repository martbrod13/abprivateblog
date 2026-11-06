import type { Metadata } from 'next';
import Kompas from '@/components/Kompas';
import UrgencyScale from '@/components/UrgencyScale';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Kompas – jak pilne to jest i gdzie iść?',
  description:
    'Odpowiedz na kilka pytań i dowiedz się, czy dzwonić na 112, jechać na SOR, iść do nocnej i świątecznej opieki, umówić się do lekarza rodzinnego czy obserwować objawy w domu.',
};

export default function KompasPage() {
  return (
    <div className="container">
      <header className="page-head narrow">
        <span className="eyebrow">Kompas</span>
        <h1>Jak pilne to jest?</h1>
        <p className="lead">
          Wybierz, co się dzieje, i odpowiedz na kilka prostych pytań. Kompas podpowie, gdzie szukać pomocy i jak
          szybko. Zawsze zaczyna od sygnałów alarmowych.
        </p>
      </header>

      <section style={{ marginBottom: '2.5rem' }}>
        <UrgencyScale />
      </section>

      <Kompas />

      <section className="section-tight">
        <div className="cards-3">
          <div className="card">
            <h3>112 lub 999</h3>
            <p className="muted" style={{ margin: 0 }}>
              Gdy zagrożone jest życie lub zdrowie: ciężka duszność, ból w klatce piersiowej, objawy udaru, utrata
              przytomności, poważny uraz.
            </p>
          </div>
          <div className="card">
            <h3>Nocna i świąteczna opieka</h3>
            <p className="muted" style={{ margin: 0 }}>
              Gdy przychodnia jest zamknięta: w dni powszednie 18:00–8:00 i całą dobę w weekendy oraz święta. Bez
              skierowania i bez rejonizacji.
            </p>
          </div>
          <div className="card">
            <h3>Infolinia NFZ</h3>
            <p className="muted" style={{ margin: 0 }}>
              <a href={`tel:${site.tipPhone.replace(/\s/g, '')}`}>{site.tipPhone}</a> – całodobowo podpowie, gdzie jest
              najbliższy punkt nocnej pomocy lub SOR. Konsultanci nie udzielają porad medycznych.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
