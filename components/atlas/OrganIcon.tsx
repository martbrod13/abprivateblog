// Ilustracje narządów – proste, spójne, w stylu strony.

const colors: Record<string, string> = {
  mozg: '#e39aac',
  tarczyca: '#4fb594',
  'tchawica-i-oskrzela': '#6fb8d8',
  pluca: '#5aa2c8',
  przepona: '#d27f7f',
  serce: '#d9433a',
  aorta: '#e4503f',
  watroba: '#b04f39',
  zoladek: '#d9973f',
  trzustka: '#e2b061',
  jelita: '#d48d72',
  nerki: '#9c74c9',
};

export function organColor(slug: string): string {
  return colors[slug] ?? '#1f5e5b';
}

function Shape({ slug, c }: { slug: string; c: string }) {
  switch (slug) {
    case 'mozg':
      return (
        <g>
          <path d="M32 14c-4-4-12-3-14 2-6 0-9 6-7 11-4 3-3 10 2 12 0 5 6 8 10 5 3 3 7 2 9-1V14z" fill={c} />
          <path d="M32 14c4-4 12-3 14 2 6 0 9 6 7 11 4 3 3 10-2 12 0 5-6 8-10 5-3 3-7 2-9-1V14z" fill={c} opacity=".8" />
          <path d="M20 24c3 1 5 3 5 6M18 34c4-1 7 1 8 4M44 24c-3 1-5 3-5 6M46 34c-4-1-7 1-8 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity=".7" />
          <path d="M28 46c1 4 3 6 6 6" stroke={c} strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      );
    case 'tarczyca':
      return (
        <g>
          <path d="M31 30c-2-9-8-15-13-13-5 2-5 12-2 19 3 6 9 7 12 4 2-2 3-6 3-10z" fill={c} />
          <path d="M33 30c2-9 8-15 13-13 5 2 5 12 2 19-3 6-9 7-12 4-2-2-3-6-3-10z" fill={c} opacity=".8" />
          <rect x="27" y="31" width="10" height="6" rx="3" fill={c} />
          <path d="M32 6v12" stroke="#9fb4b8" strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case 'tchawica-i-oskrzela':
      return (
        <g fill="none" stroke={c} strokeLinecap="round">
          <path d="M32 6v24" strokeWidth="7" />
          <path d="M32 30c-4 4-9 6-14 8M32 30c4 4 9 6 14 8" strokeWidth="5" />
          <path d="M18 38c-3 3-5 7-6 12M18 38c0 4 1 8 3 12M46 38c3 3 5 7 6 12M46 38c0 4-1 8-3 12" strokeWidth="3" />
          <path d="M28 10h8M28 15h8M28 20h8M28 25h8" stroke="#fff" strokeWidth="1.6" opacity=".8" />
        </g>
      );
    case 'pluca':
      return (
        <g>
          <path d="M29 20c-6-2-12 3-15 12-3 9-3 18 3 20 5 2 10-1 12-6V20z" fill={c} />
          <path d="M35 20c6-2 12 3 15 12 3 9 3 18-3 20-5 2-10-1-12-6V20z" fill={c} opacity=".8" />
          <path d="M32 6v16M32 22l-4 6M32 22l4 6" stroke="#9fb4b8" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M22 32c-2 3-3 7-3 10M42 32c2 3 3 7 3 10" stroke="#fff" strokeWidth="1.6" fill="none" opacity=".6" strokeLinecap="round" />
        </g>
      );
    case 'przepona':
      return (
        <g>
          <path d="M8 44c4-16 14-24 24-24s20 8 24 24c-6-4-12-6-24-6S14 40 8 44z" fill={c} />
          <path d="M14 38c4-8 10-12 18-12s14 4 18 12" stroke="#fff" strokeWidth="1.6" fill="none" opacity=".6" />
          <path d="M32 8v10" stroke="#9fb4b8" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 4" />
        </g>
      );
    case 'serce':
      return (
        <g>
          <path d="M26 16c-2-4 2-8 6-6 3 1 3 4 3 6" stroke="#e4503f" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M38 14c2-3 6-3 7 0" stroke="#4f8cff" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M20 26c0-7 7-10 12-6 5-4 14-2 14 6 0 10-8 18-16 24-2 1-4 0-5-2-3-6-5-14-5-22z" fill={c} />
          <path d="M30 22c-2 8-1 18 2 26" stroke="#fff" strokeWidth="1.6" fill="none" opacity=".6" strokeLinecap="round" />
        </g>
      );
    case 'aorta':
      return (
        <g fill="none" strokeLinecap="round">
          <path d="M24 46V24c0-10 16-10 16 0v32" stroke={c} strokeWidth="7" />
          <path d="M28 16V7M32 15V6M36 16V8" stroke={c} strokeWidth="3" />
          <path d="M40 36h8M40 44h7" stroke={c} strokeWidth="2.5" />
          <circle cx="24" cy="48" r="6" fill="#d9433a" />
        </g>
      );
    case 'watroba':
      return (
        <g>
          <path d="M8 26c4-8 18-10 34-9 10 1 15 4 14 8-2 6-10 9-18 13-8 4-14 10-20 9-7-1-13-12-10-21z" fill={c} />
          <ellipse cx="34" cy="40" rx="4" ry="6" fill="#7bb661" transform="rotate(20 34 40)" />
          <path d="M30 18c-2 8-1 16 2 22" stroke="#fff" strokeWidth="1.6" opacity=".5" fill="none" />
        </g>
      );
    case 'zoladek':
      return (
        <g>
          <path d="M24 8c0 6 2 10 6 12 8 3 16 6 18 16 2 10-6 18-16 18-8 0-14-4-16-10 4 2 9 2 12-1 3-3 2-8-2-11-6-4-8-10-6-24z" fill={c} />
          <path d="M34 26c5 2 8 6 8 11" stroke="#fff" strokeWidth="1.6" opacity=".6" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'trzustka':
      return (
        <g>
          <path d="M8 38c0-6 6-9 12-8 8 1 14-4 22-8 6-3 14-1 14 3 0 5-8 6-14 9-8 4-14 10-24 11-6 1-10-2-10-7z" fill={c} />
          <path d="M14 38c10 0 20-6 34-12" stroke="#fff" strokeWidth="1.6" opacity=".6" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'jelita':
      return (
        <g fill="none" strokeLinecap="round">
          <path d="M14 50V18h36v32" stroke="#b9775e" strokeWidth="6" />
          <path d="M22 26c6-2 14-2 20 0 3 2-1 5-6 5h-8c-5 0-7 4-2 5h12c5 1 4 5-2 6-6 1-12 0-14-2" stroke={c} strokeWidth="4" />
        </g>
      );
    case 'nerki':
      return (
        <g>
          <path d="M20 14c-7 0-12 8-12 18s5 18 12 18c5 0 7-4 5-8-2-5-2-15 0-20 2-4 0-8-5-8z" fill={c} />
          <path d="M44 14c7 0 12 8 12 18s-5 18-12 18c-5 0-7-4-5-8 2-5 2-15 0-20-2-4 0-8 5-8z" fill={c} opacity=".85" />
          <path d="M24 34c3 2 5 6 6 14M40 34c-3 2-5 6-6 14" stroke="#e0c84f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
      );
    default:
      return <circle cx="32" cy="32" r="16" fill={c} />;
  }
}

export default function OrganIcon({ slug, title }: { slug: string; title?: string }) {
  const c = organColor(slug);
  return (
    <svg viewBox="0 0 64 64" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <circle cx="32" cy="32" r="31" fill={c} opacity=".1" />
      <Shape slug={slug} c={c} />
    </svg>
  );
}
