import type { Metadata } from 'next';
import Link from 'next/link';
import SpiroCheck from '@/components/smoking/SpiroCheck';
import QuitCounter from '@/components/smoking/QuitCounter';
import { quitHelp } from '@/lib/content/smoking';
import ReviewNote from '@/components/ReviewNote';

export const metadata: Metadata = {
  title: 'Palenie i płuca – spirometria i licznik po rzuceniu palenia',
  description:
    'Sprawdź, czy warto zrobić spirometrię, uruchom licznik po rzuceniu palenia i zobacz, gdzie dostać bezpłatną pomoc.',
};

export default function SmokingPage() {
  return (
    <div className="container">
      <header className="page-head narrow">
        <span className="eyebrow">Palenie i płuca</span>
        <h1>Nigdy nie jest za późno dla płuc</h1>
        <p className="lead">
          Sprawdź, czy warto zrobić spirometrię, a jeśli rzucasz palenie – śledź, jak organizm wraca do formy. Każdy dzień
          bez papierosa się liczy.
        </p>
        <nav className="tag-row" aria-label="Na tej stronie" style={{ gap: '0.5rem' }}>
          <a className="tile-link" href="#spirometria">
            🫁 Czy zrobić spirometrię?
          </a>
          <a className="tile-link" href="#licznik">
            ⏱ Licznik bez papierosa
          </a>
          <a className="tile-link" href="#pomoc">
            🤝 Gdzie szukać pomocy
          </a>
        </nav>
      </header>

      <section id="spirometria" className="section-tight" style={{ scrollMarginTop: '100px' }}>
        <div className="article-grid">
          <div>
            <h2>Czy powinienem zrobić spirometrię?</h2>
            <p className="muted">Kilka pytań, które pomogą zdecydować, czy porozmawiać z lekarzem o badaniu.</p>
            <SpiroCheck />
          </div>
          <aside>
            <div className="card">
              <h3 style={{ fontSize: '1.1rem' }}>Co to jest spirometria?</h3>
              <p className="muted" style={{ fontSize: '0.95rem' }}>
                Badanie, w którym mocno wydmuchujesz powietrze przez ustnik. Pokazuje, ile powietrza mieszczą płuca i czy
                oskrzela nie są zwężone. Jest bezbolesne i trwa kilkanaście minut.
              </p>
              <Link href="/z-gabinetu/spirometria-jak-sie-przygotowac">Jak się przygotować →</Link>
            </div>
            <div className="card">
              <h3 style={{ fontSize: '1.1rem' }}>POChP rozwija się po cichu</h3>
              <p className="muted" style={{ fontSize: '0.95rem' }}>
                Wiele osób przez lata tłumaczy zadyszkę wiekiem albo kondycją. Spirometria pozwala wykryć chorobę wcześnie.
              </p>
              <Link href="/czym-sie-rozni/astma-czy-pochp">Astma czy POChP? →</Link>
            </div>
          </aside>
        </div>
      </section>

      <section id="licznik" className="section band" style={{ scrollMarginTop: '100px', borderRadius: 28 }}>
        <div className="container narrow" style={{ padding: 0 }}>
          <span className="eyebrow">Licznik bez papierosa</span>
          <h2>Co się dzieje w organizmie po rzuceniu palenia</h2>
          <p className="muted">
            Podaj datę ostatniego papierosa – zobaczysz, ile już zyskałeś(-aś) i co czeka Cię dalej. Oś czasu opiera się
            na danych Światowej Organizacji Zdrowia.
          </p>
          <QuitCounter />
        </div>
      </section>

      <section id="pomoc" className="section-tight" style={{ scrollMarginTop: '100px' }}>
        <h2>Gdzie szukać pomocy</h2>
        <div className="cards-3">
          {quitHelp.map((h) => (
            <div key={h.title} className="card">
              <h3 style={{ fontSize: '1.15rem' }}>{h.title}</h3>
              <p className="muted">{h.text}</p>
              {h.phone && (
                <p style={{ margin: 0 }}>
                  <a href={`tel:${h.phone.replace(/\s/g, '')}`}>
                    <strong>{h.phone}</strong>
                  </a>{' '}
                  (stacjonarne)
                  {h.phone2 && (
                    <>
                      <br />
                      <a href={`tel:${h.phone2.replace(/\s/g, '')}`}>
                        <strong>{h.phone2}</strong>
                      </a>{' '}
                      (komórki)
                    </>
                  )}
                </p>
              )}
              {h.url && (
                <p style={{ margin: '0.5rem 0 0' }}>
                  <a href={h.url} target="_blank" rel="noopener noreferrer">
                    jakrzucicpalenie.pl
                  </a>
                </p>
              )}
            </div>
          ))}
        </div>
        <div className="card" style={{ marginTop: '1rem' }}>
          <h3 style={{ fontSize: '1.1rem' }}>E-papierosy i saszetki to też nikotyna</h3>
          <p className="muted" style={{ margin: 0 }}>
            Uzależniają tak samo jak papierosy, a ich wpływ na płuca wciąż jest badany. Jeśli chcesz z nich zrezygnować,
            możesz skorzystać z tej samej pomocy.
          </p>
        </div>
        <ReviewNote compact />
        <p className="muted" style={{ fontSize: '0.85rem' }}>
          Źródło osi czasu: Światowa Organizacja Zdrowia (WHO), „Health benefits of smoking cessation”.
        </p>
      </section>
    </div>
  );
}
