import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container narrow" style={{ padding: '5rem 1.25rem', textAlign: 'center' }}>
      <span className="eyebrow">404</span>
      <h1>Nie ma takiej strony</h1>
      <p className="lead" style={{ margin: '0 auto 1.5rem' }}>
        Być może adres się zmienił. Zacznij od strony głównej albo od Kompasu.
      </p>
      <div className="tag-row" style={{ justifyContent: 'center', gap: '0.6rem' }}>
        <Link href="/" className="btn btn-primary">
          Strona główna
        </Link>
        <Link href="/kompas" className="btn btn-ghost">
          Kompas
        </Link>
      </div>
    </div>
  );
}
