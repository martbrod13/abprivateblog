import type { Metadata } from 'next';
import Link from 'next/link';
import { aidCategories, firstAid } from '@/lib/content/firstaid';
import { site } from '@/lib/site';
import PrintButton from '@/components/PrintButton';
import OfflineReady from '@/components/pwa/OfflineReady';

export const metadata: Metadata = {
  title: 'Ściągawka pierwszej pomocy do druku',
  description: 'Wszystkie hasła pierwszej pomocy na jednej kartce – wydrukuj i powieś na lodówce.',
};

export default function CheatSheetPage() {
  return (
    <div className="container">
      <div className="no-print page-head narrow">
        <nav className="breadcrumbs" aria-label="Okruszki">
          <Link href="/pierwsza-pomoc">Pierwsza pomoc</Link> / Ściągawka
        </nav>
        <h1>Ściągawka na lodówkę</h1>
        <p className="lead">Wydrukuj i powieś tam, gdzie wszyscy domownicy ją zobaczą. Hasła zapamiętuje się „przy okazji”.</p>
        <PrintButton />
      </div>

      <div className="cheat">
        <div className="cheat-head">
          <strong>W nagłej sytuacji: 112</strong>
          <span>Gdzie · Co · Kto · głośnik · nie rozłączaj się pierwszy</span>
        </div>
        {aidCategories.map((c) => {
          const items = firstAid.filter((a) => a.category === c.id && a.slug !== 'jak-dzwonic-112');
          if (items.length === 0) return null;
          return (
            <div key={c.id} className="cheat-section">
              <p className="cheat-cat">
                {c.icon} {c.name}
              </p>
              <div className="cheat-grid">
                {items.map((a) => (
                  <div key={a.slug} className="cheat-item" style={{ borderLeftColor: a.color }}>
                    <span className="cheat-title">
                      {a.icon} {a.title}
                    </span>
                    <strong className="cheat-hook" style={{ color: a.color }}>
                      {a.hook}
                    </strong>
                    <span className="cheat-remember">{a.remember}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
        <p className="cheat-foot">
          {site.name} · pierwsza pomoc u dorosłych wg wytycznych ERC 2021 · nie zastępuje kursu pierwszej pomocy
        </p>
      </div>
      <OfflineReady silent />
    </div>
  );
}
