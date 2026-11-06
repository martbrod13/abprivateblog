import type { Metadata } from 'next';
import Link from 'next/link';
import { posts } from '@/lib/content/posts';
import { doctorFullName } from '@/lib/content/doctor';
import { formatDate } from '@/lib/format';

export const metadata: Metadata = {
  title: 'Z gabinetu – pytania pacjentów i odpowiedzi lekarza',
  description: `Prawdziwe pytania z gabinetu i odpowiedzi ${doctorFullName}, pulmonologa i internisty.`,
};

export default function PostsPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="container">
      <header className="page-head narrow">
        <span className="eyebrow">Z gabinetu</span>
        <h1>Pacjent pyta, lekarz odpowiada</h1>
        <p className="lead">
          Pytania, które padają w gabinecie najczęściej. Każdy wpis możesz przeczytać w 30 sekund albo w pełnej wersji.
        </p>
      </header>
      <div className="cards-3">
        {sorted.map((p) => (
          <Link key={p.slug} href={`/z-gabinetu/${p.slug}`} className="card post-card">
            <div className="tag-row">
              <span className={`chip chip-level-${p.level}`}>{p.level === 'podstawy' ? 'Podstawy' : 'Dla dociekliwych'}</span>
              {p.audio && <span className="chip">🎧 audio</span>}
            </div>
            <blockquote>„{p.question}”</blockquote>
            <h3>{p.title}</h3>
            <span className="muted" style={{ fontSize: '0.85rem' }}>
              {formatDate(p.date)}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
