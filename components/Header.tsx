'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav, site } from '@/lib/site';
import { doctor } from '@/lib/content/doctor';

const SIZES = [100, 112.5, 125];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [sizeIdx, setSizeIdx] = useState(0);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('rozmiar-tekstu');
      if (saved) {
        const idx = Number(saved);
        if (idx >= 0 && idx < SIZES.length) setSizeIdx(idx);
      }
    } catch {
      /* brak dostępu do localStorage – ignorujemy */
    }
  }, []);

  useEffect(() => {
    document.documentElement.style.fontSize = `${SIZES[sizeIdx]}%`;
    try {
      window.localStorage.setItem('rozmiar-tekstu', String(sizeIdx));
    } catch {
      /* ignorujemy */
    }
  }, [sizeIdx]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label={`${site.name} – strona główna`}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="30" height="30">
              <path d="M16 4c0 6-1 9-4 11-3 2-6 3-6 8 0 3 2 5 4 5 4 0 6-3 6-8V4z" fill="currentColor" opacity=".9" />
              <path d="M16 4c0 6 1 9 4 11 3 2 6 3 6 8 0 3-2 5-4 5-4 0-6-3-6-8V4z" fill="currentColor" opacity=".55" />
            </svg>
          </span>
          <span className="brand-text">
            <strong>{site.name}</strong>
            <small>
              {doctor.title} {doctor.firstName} {doctor.lastName}
            </small>
          </span>
        </Link>

        <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Główna nawigacja">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname?.startsWith(item.href) ? 'active' : undefined}
            >
              {item.label}
            </Link>
          ))}
          <a className="btn btn-primary nav-cta" href={doctor.bookingUrl} target="_blank" rel="noopener noreferrer">
            Umów wizytę
          </a>
        </nav>

        <div className="header-tools">
          <button
            type="button"
            className="text-size"
            onClick={() => setSizeIdx((i) => (i + 1) % SIZES.length)}
            aria-label="Zmień rozmiar tekstu"
            title="Zmień rozmiar tekstu"
          >
            A<span>A</span>
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
