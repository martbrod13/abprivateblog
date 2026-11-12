'use client';

// Rejestruje service worker (public/sw.js) – tylko w wersji produkcyjnej,
// żeby podczas pracy w VS Code (npm run dev) nic się nie zapisywało w pamięci przeglądarki.
// Łapie też zdarzenie „można zainstalować aplikację”, bo przeglądarka wysyła je tylko raz, zaraz po wejściu.

import { useEffect } from 'react';

export interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

declare global {
  interface Window {
    __oddechInstall?: InstallPromptEvent | null;
  }
}

export const INSTALL_EVENT = 'oddech-install-available';

export default function ServiceWorkerRegister() {
  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      window.__oddechInstall = e as InstallPromptEvent;
      window.dispatchEvent(new Event(INSTALL_EVENT));
    };
    const onInstalled = () => {
      window.__oddechInstall = null;
      window.dispatchEvent(new Event(INSTALL_EVENT));
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);

    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      const v = process.env.NEXT_PUBLIC_BUILD_ID || '1';
      navigator.serviceWorker.register(`/sw.js?v=${encodeURIComponent(v)}`, { scope: '/' }).catch(() => {
        /* np. przeglądarka w trybie prywatnym – strona działa normalnie, tylko bez trybu offline */
      });
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  return null;
}
