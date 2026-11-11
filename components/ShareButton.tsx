'use client';

import { useState } from 'react';

// Udostępnij stronę (np. wyślij mamie lub tacie). Na telefonie otwiera systemowe menu udostępniania.

export default function ShareButton({ title, text }: { title: string; text?: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch {
        /* użytkownik anulował – spróbujemy skopiować link */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" className="btn btn-ghost" onClick={share}>
      {copied ? '✓ Link skopiowany' : '↗ Wyślij komuś bliskiemu'}
    </button>
  );
}
