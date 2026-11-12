'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { menuGroups, nav, site } from '@/lib/site';
import { doctor } from '@/lib/content/doctor';

const SIZES = [100, 112.5, 125];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [sizeIdx, setSizeIdx] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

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

  // Zamykanie menu: Escape albo kliknięcie poza nagłówkiem.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: { key: string }) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  // Podświetl najdokładniej pasujący link (np. Ściągawka, a nie cała Pierwsza pomoc).
  const allHrefs = menuGroups.flatMap((g) => g.links.map((l) => l.href));
  const activeHref = allHrefs
    .filter((h) => pathname === h || pathname?.startsWith(h + '/'))
    .sort((a, b) => b.length - a.length)[0];
  const isActive = (href: string) => href === activeHref;

  return (
    <header className={`site-header${open ? ' menu-open' : ''}`} ref={headerRef}>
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

        <nav className="main-nav" aria-label="Główna nawigacja">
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
            ref={toggleRef}
            type="button"
            className={`menu-toggle${open ? ' is-open' : ''}`}
            aria-expanded={open}
            aria-controls="pelne-menu"
            aria-label={open ? 'Zamknij menu' : 'Otwórz menu – wszystkie działy'}
            title="Wszystkie działy"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="pelne-menu" className={`menu-panel${open ? ' is-open' : ''}`} hidden={!open}>
        <div className="container">
          <nav className="menu-grid" aria-label="Wszystkie działy">
            {menuGroups.map((g) => (
              <div key={g.title} className="menu-group">
                <p className="menu-group-title">{g.title}</p>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className={isActive(l.href) ? 'active' : undefined}
                        aria-current={pathname === l.href ? 'page' : undefined}
                        onClick={() => setOpen(false)}
                      >
                        <span>{l.label}</span>
                        {l.hint ? <small>{l.hint}</small> : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="menu-bottom">
            <a className="btn btn-primary" href={doctor.bookingUrl} target="_blank" rel="noopener noreferrer">
              Umów wizytę
            </a>
            <a className="menu-phone menu-phone-red" href="tel:112">
              📞 112 – numer alarmowy
            </a>
            <a className="menu-phone" href="tel:999">
              999 – pogotowie
            </a>
            <a className="menu-phone" href={`tel:${site.tipPhone.replace(/\s/g, '')}`}>
              {site.tipPhone} – infolinia NFZ
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
