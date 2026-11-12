'use client';

// Pasek w dziale pierwszej pomocy:
//  - prosi service worker o zapisanie wszystkich kart na urządzeniu i pokazuje, czy już działają offline,
//  - pokazuje przycisk „Zainstaluj na telefonie” (Android/Chrome/Edge) albo instrukcję dla iPhone’a.

import { useEffect, useState } from 'react';
import { INSTALL_EVENT } from './ServiceWorkerRegister';

type CacheState = 'idle' | 'working' | 'ready' | 'partial';

function isIos() {
  const ua = navigator.userAgent;
  return /iphone|ipad|ipod/i.test(ua) || (ua.includes('Macintosh') && navigator.maxTouchPoints > 1);
}

function isStandalone() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

/** silent – tylko zapisuje karty w tle, nic nie pokazuje (na kartach sytuacji nie chcemy rozpraszać). */
export default function OfflineReady({ silent = false }: { silent?: boolean }) {
  const [supported, setSupported] = useState(false);
  const [state, setState] = useState<CacheState>('idle');
  const [canInstall, setCanInstall] = useState(false);
  const [ios, setIos] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [showIosHint, setShowIosHint] = useState(false);

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator) || !('caches' in window)) return;
    setSupported(true);
    setIos(isIos());
    setInstalled(isStandalone());

    const syncInstall = () => setCanInstall(!!window.__oddechInstall);
    syncInstall();
    window.addEventListener(INSTALL_EVENT, syncInstall);

    const onMessage = (e: MessageEvent) => {
      const d = e.data || {};
      if (d.type === 'aid-cached') setState(d.total && d.ok === d.total ? 'ready' : 'partial');
      if (d.type === 'aid-failed') setState('partial');
    };
    navigator.serviceWorker.addEventListener('message', onMessage);

    let cancelled = false;
    setState('working');
    // Gdyby service worker w ogóle nie odpowiedział (np. tryb prywatny) – nie wisimy z komunikatem w nieskończoność.
    const giveUp = window.setTimeout(() => setState((s) => (s === 'working' ? 'idle' : s)), 60000);
    navigator.serviceWorker.ready.then((reg) => {
      if (!cancelled) reg.active?.postMessage({ type: 'cache-aid' });
    });

    return () => {
      cancelled = true;
      window.clearTimeout(giveUp);
      window.removeEventListener(INSTALL_EVENT, syncInstall);
      navigator.serviceWorker.removeEventListener('message', onMessage);
    };
  }, []);

  if (!supported || silent) return null;
  if (state === 'idle' && !canInstall && !ios && !installed) return null;

  async function install() {
    const ev = window.__oddechInstall;
    if (!ev) return;
    await ev.prompt();
    const choice = await ev.userChoice;
    if (choice.outcome === 'accepted') {
      window.__oddechInstall = null;
      setCanInstall(false);
      setInstalled(true);
    }
  }

  const text =
    state === 'ready'
      ? 'Pierwsza pomoc działa na tym urządzeniu także bez internetu.'
      : state === 'partial'
        ? 'Część kart zapisała się do użytku bez internetu. Reszta dopisze się przy następnej wizycie z zasięgiem.'
        : 'Zapisuję pierwszą pomoc na tym urządzeniu, żeby działała bez internetu…';

  return (
    <div className={`offline-card no-print${state === 'ready' ? ' is-ready' : ''}`} data-noread role="status">
      {state !== 'idle' && (
        <div className="offline-status">
          <span className="offline-dot" aria-hidden="true" />
          <span>{text}</span>
        </div>
      )}
      {installed ? (
        <span className="muted">✓ Zainstalowane jako aplikacja</span>
      ) : canInstall ? (
        <button type="button" className="btn btn-primary" onClick={install}>
          📲 Zainstaluj na telefonie
        </button>
      ) : ios ? (
        <button type="button" className="btn btn-ghost" onClick={() => setShowIosHint((v) => !v)} aria-expanded={showIosHint}>
          📲 Dodaj do ekranu głównego
        </button>
      ) : null}
      {showIosHint && !installed && (
        <p className="ios-hint">
          W Safari stuknij <strong>Udostępnij</strong> (kwadrat ze strzałką w górę), a potem{' '}
          <strong>„Do ekranu początkowego”</strong>. Ikona pojawi się obok innych aplikacji.
        </p>
      )}
    </div>
  );
}
