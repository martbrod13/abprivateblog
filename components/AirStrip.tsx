import Link from 'next/link';
import { getAirReport, worstStation } from '@/lib/air';

// Mały pasek „Powietrze dziś” na stronę główną (komponent serwerowy).

export default async function AirStrip() {
  const report = await getAirReport();
  const worst = worstStation(report);
  if (!report.ok || !worst?.index) {
    return (
      <Link href="/powietrze" className="air-strip">
        <span className="air-dot" style={{ background: '#9aa5a8' }} />
        Sprawdź jakość powietrza w Twoim mieście →
      </Link>
    );
  }
  return (
    <Link href="/powietrze" className="air-strip">
      <span className="air-dot" style={{ background: worst.index.color }} />
      <span>
        Powietrze dziś: <strong>{worst.index.name}</strong> ({worst.city})
      </span>
      <span className="air-strip-more">Rady pulmonologa →</span>
    </Link>
  );
}
