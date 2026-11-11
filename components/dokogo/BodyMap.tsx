'use client';

import type { KeyboardEvent } from 'react';
import type { RegionId } from '@/lib/content/symptoms';

// Klikana mapa ciała (widok z przodu). Plecy, skóra, całe ciało i samopoczucie
// są wybierane przyciskami obok mapy.

const shapes: { id: RegionId; label: string; paths: string[]; ellipse?: { cx: number; cy: number; rx: number; ry: number } }[] = [
  { id: 'glowa', label: 'Głowa', paths: [], ellipse: { cx: 100, cy: 40, rx: 26, ry: 30 } },
  { id: 'szyja', label: 'Szyja i gardło', paths: ['M88 68h24v22H88z'] },
  { id: 'klatka', label: 'Klatka piersiowa', paths: ['M58 94 Q100 84 142 94 L146 160 Q100 168 54 160 Z'] },
  { id: 'brzuch', label: 'Brzuch', paths: ['M55 163 Q100 171 145 163 L141 214 Q100 221 59 214 Z'] },
  { id: 'miednica', label: 'Podbrzusze i drogi moczowe', paths: ['M59 217 Q100 224 141 217 L137 252 Q100 268 63 252 Z'] },
  {
    id: 'konczyny',
    label: 'Ręce i nogi',
    paths: [
      'M55 96 L40 102 L27 190 L20 252 L34 254 L45 196 L56 136 Z',
      'M145 96 L160 102 L173 190 L180 252 L166 254 L155 196 L144 136 Z',
      'M66 256 L61 332 L63 410 L86 410 L90 332 L98 266 Z',
      'M134 256 L139 332 L137 410 L114 410 L110 332 L102 266 Z',
    ],
  },
];

interface Props {
  selected: RegionId | null;
  onSelect: (id: RegionId) => void;
}

export default function BodyMap({ selected, onSelect }: Props) {
  const onKey = (e: KeyboardEvent, id: RegionId) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(id);
    }
  };

  return (
    <svg viewBox="0 0 200 420" className="body-map" aria-label="Mapa ciała – wybierz miejsce, które dolega">
      {shapes.map((s) => (
        <g
          key={s.id}
          role="button"
          tabIndex={0}
          aria-label={s.label}
          aria-pressed={selected === s.id}
          className={`map-region ${selected === s.id ? 'is-selected' : ''}`}
          onClick={() => onSelect(s.id)}
          onKeyDown={(e) => onKey(e, s.id)}
        >
          <title>{s.label}</title>
          {s.ellipse && <ellipse {...s.ellipse} />}
          {s.paths.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      ))}
    </svg>
  );
}
