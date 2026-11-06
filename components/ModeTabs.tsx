'use client';

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

interface Props {
  learn: ReactNode;
  trouble: ReactNode;
}

const TROUBLE_HASH = '#cos-mi-dolega';

export default function ModeTabs({ learn, trouble }: Props) {
  const [mode, setMode] = useState<'learn' | 'trouble'>('learn');

  useEffect(() => {
    const sync = () => setMode(window.location.hash === TROUBLE_HASH ? 'trouble' : 'learn');
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const change = (m: 'learn' | 'trouble') => {
    setMode(m);
    const url = m === 'trouble' ? TROUBLE_HASH : window.location.pathname;
    window.history.replaceState(null, '', url);
  };

  return (
    <div>
      <div className="mode-tabs" role="tablist" aria-label="Tryb">
        <button
          type="button"
          role="tab"
          id="tab-learn"
          aria-selected={mode === 'learn'}
          aria-controls="panel-learn"
          onClick={() => change('learn')}
        >
          📖 Jak to działa?
        </button>
        <button
          type="button"
          role="tab"
          id="tab-trouble"
          aria-selected={mode === 'trouble'}
          aria-controls="panel-trouble"
          onClick={() => change('trouble')}
        >
          🩺 Coś mi dolega
        </button>
      </div>
      <div role="tabpanel" id="panel-learn" aria-labelledby="tab-learn" hidden={mode !== 'learn'}>
        {learn}
      </div>
      <div role="tabpanel" id="panel-trouble" aria-labelledby="tab-trouble" hidden={mode !== 'trouble'}>
        {trouble}
      </div>
    </div>
  );
}
