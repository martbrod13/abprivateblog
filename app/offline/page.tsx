import type { Metadata } from 'next';
import { firstAid, aidCategories } from '@/lib/content/firstaid';

// Strona pokazywana przez service worker, gdy nie ma internetu,
// a ktoś otworzy stronę, której nie ma zapisanej na urządzeniu.
// Zwykłe <a> zamiast <Link>: bez internetu pełne przejście przez service worker jest pewniejsze.

export const metadata: Metadata = {
  title: 'Brak internetu',
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <div className="container narrow" style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>
      <span className="eyebrow">Brak połączenia</span>
      <h1>Nie masz teraz internetu</h1>
      <p className="lead">
        Tej strony nie ma zapisanej na Twoim urządzeniu. <strong>Pierwsza pomoc działa bez internetu</strong> – jeśli
        wcześniej otworzyłeś ją na tym telefonie.
      </p>

      <div className="tag-row" style={{ gap: '0.6rem', margin: '1.5rem 0' }}>
        <a className="btn btn-primary" href="tel:112" style={{ background: 'var(--red)', fontSize: '1.1rem' }}>
          📞 Zadzwoń 112
        </a>
        <a className="btn btn-ghost" href="/pierwsza-pomoc">
          Pierwsza pomoc
        </a>
        <a className="btn btn-ghost" href="/pierwsza-pomoc/sciagawka">
          Ściągawka
        </a>
      </div>
      <p className="muted">Do dzwonienia nie potrzebujesz internetu – zwykłe połączenie telefoniczne działa bez danych komórkowych.</p>

      {aidCategories.map((c) => {
        const items = firstAid.filter((a) => a.category === c.id);
        if (!items.length) return null;
        return (
          <section key={c.id} style={{ marginTop: '1.8rem' }}>
            <h2 className="aid-group-title">
              {c.icon} {c.name}
            </h2>
            <ul className="offline-list">
              {items.map((a) => (
                <li key={a.slug}>
                  <a href={`/pierwsza-pomoc/${a.slug}`}>
                    <span aria-hidden="true">{a.icon}</span> {a.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
