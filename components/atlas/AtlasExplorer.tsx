'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { organs, getOrgan } from '@/lib/content/organs';
import { systems } from '@/lib/content/systems';
import type { SystemFilter } from './Body3D';
import OrganIcon from './OrganIcon';
import OrganDrawer from './OrganDrawer';

const Body3D = dynamic(() => import('./Body3D'), {
  ssr: false,
  loading: () => <div className="stage-hint">Ładuję model…</div>,
});

interface Props {
  layout: 'hero' | 'full';
  intro?: ReactNode;
  gridTitle?: string;
  gridLead?: string;
}

export default function AtlasExplorer({ layout, intro, gridTitle, gridLead }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [system, setSystem] = useState<SystemFilter>('all');

  // obsługa linku typu /atlas?narzad=pluca
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('narzad');
    if (slug && getOrgan(slug)) setSelected(slug);
  }, []);

  const select = useCallback((slug: string) => setSelected(slug), []);
  const close = useCallback(() => setSelected(null), []);

  const selectedOrgan = selected ? getOrgan(selected) : undefined;

  const stage = (
    <div className={`stage ${layout === 'full' ? 'atlas-stage' : 'hero-stage'}`}>
      <div className="stage-systems" role="group" aria-label="Pokaż układ">
        <button type="button" className="sys-btn" aria-pressed={system === 'all'} onClick={() => setSystem('all')}>
          Całe ciało
        </button>
        {systems.map((s) => (
          <button
            key={s.id}
            type="button"
            className="sys-btn"
            aria-pressed={system === s.id}
            onClick={() => setSystem(s.id)}
            title={s.short}
          >
            <i style={{ background: s.color }} />
            {s.name}
          </button>
        ))}
      </div>
      <Body3D selected={selected} system={system} onSelect={select} />
    </div>
  );

  const grid = (
    <div>
      {(gridTitle || gridLead) && (
        <div className="section-head">
          <div>
            <span className="eyebrow">Atlas ciała</span>
            {gridTitle && <h2 style={{ margin: 0 }}>{gridTitle}</h2>}
          </div>
          {gridLead && <p className="muted">{gridLead}</p>}
        </div>
      )}
      <div className="organ-grid">
        {organs.map((o) => {
          const inSystem = system === 'all' || o.systems.includes(system);
          return (
            <button
              key={o.slug}
              type="button"
              className={`organ-card ${selected === o.slug ? 'is-active' : ''} ${inSystem ? '' : 'is-dim'}`}
              onClick={() => select(o.slug)}
              aria-haspopup="dialog"
            >
              <OrganIcon slug={o.slug} />
              <strong>{o.name}</strong>
              <span>{o.tagline}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      {layout === 'hero' ? (
        <>
          <section className="hero">
            <div className="container hero-grid">
              <div>{intro}</div>
              {stage}
            </div>
          </section>
          <section className="section-tight">
            <div className="container">{grid}</div>
          </section>
        </>
      ) : (
        <div className="atlas-layout">
          {intro}
          {stage}
          {grid}
        </div>
      )}

      {selectedOrgan && (
        <OrganDrawer
          organ={selectedOrgan}
          onClose={close}
          onSelect={select}
          side={layout === 'hero' ? 'left' : 'right'}
        />
      )}
    </>
  );
}
