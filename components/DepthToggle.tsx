'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';

// Przełącznik „W 30 sekund / Pełna wersja”.

export default function DepthToggle({ short, full }: { short: ReactNode; full: ReactNode }) {
  const [mode, setMode] = useState<'short' | 'full'>('short');
  return (
    <div>
      <div className="level-toggle" role="group" aria-label="Długość tekstu" style={{ margin: '1.5rem 0 1rem' }}>
        <button type="button" aria-pressed={mode === 'short'} onClick={() => setMode('short')}>
          ⏱ W 30 sekund
        </button>
        <button type="button" aria-pressed={mode === 'full'} onClick={() => setMode('full')}>
          📖 Pełna wersja
        </button>
      </div>
      {mode === 'short' ? short : full}
    </div>
  );
}
