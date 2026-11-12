import Link from 'next/link';
import { menuGroups, site } from '@/lib/site';
import { doctor, doctorFullName } from '@/lib/content/doctor';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">{site.name}</p>
          <p className="muted">
            {doctorFullName} · {doctor.specialties.join(', ').toLowerCase()}
            {doctor.pwzConfirmed ? ` · nr PWZ ${doctor.pwz}` : ''}
          </p>
          <p className="footer-disclaimer">
            Treści na tej stronie mają charakter edukacyjny i nie zastępują wizyty u lekarza. Nie stawiamy tu
            diagnoz ani nie udzielamy porad w indywidualnych przypadkach. W stanie zagrożenia życia dzwoń na{' '}
            <a href="tel:112">112</a>.
          </p>
        </div>
        <nav aria-label="Stopka" className="footer-map">
          {menuGroups.map((g) => (
            <div key={g.title}>
              <p className="footer-heading">{g.title}</p>
              <ul className="footer-links">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div>
          <p className="footer-heading">Przydatne numery</p>
          <ul className="footer-links">
            <li>
              <a href="tel:112">112 – numer alarmowy</a>
            </li>
            <li>
              <a href="tel:999">999 – pogotowie ratunkowe</a>
            </li>
            <li>
              <a href={`tel:${site.tipPhone.replace(/\s/g, '')}`}>{site.tipPhone} – infolinia NFZ (całodobowa)</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {doctorFullName}</span>
        <span>Strona nie zbiera danych o zdrowiu i nie używa ciasteczek śledzących.</span>
      </div>
    </footer>
  );
}
