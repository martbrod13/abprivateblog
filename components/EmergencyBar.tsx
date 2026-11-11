import Link from 'next/link';

export default function EmergencyBar() {
  return (
    <div className="emergency-bar" role="note">
      <span className="emergency-dot" aria-hidden="true" />
      Zagrożenie życia? Nie czytaj – <a href="tel:112">dzwoń na 112</a>
      <Link href="/pierwsza-pomoc" className="bar-link">
        Pierwsza pomoc krok po kroku →
      </Link>
    </div>
  );
}
