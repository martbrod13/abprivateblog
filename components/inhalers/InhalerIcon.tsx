// Uproszczone ilustracje typów inhalatorów (bez znaków towarowych).

export default function InhalerIcon({ id }: { id: string }) {
  const teal = '#1f5e5b';
  const soft = '#8fd3c9';
  const content = (() => {
    switch (id) {
      case 'aerozol':
        return (
          <g>
            <rect x="26" y="8" width="14" height="28" rx="4" fill="#9fb4b8" />
            <path d="M22 30h22v18c0 3-2 5-5 5H27v6H14v-9c0-3 2-5 5-5h3V30z" fill={teal} />
            <rect x="14" y="50" width="13" height="9" rx="2" fill={soft} />
          </g>
        );
      case 'komora':
        return (
          <g>
            <rect x="40" y="10" width="10" height="20" rx="3" fill="#9fb4b8" />
            <path d="M37 26h16v12H37z" fill={teal} />
            <path d="M8 34c0-6 6-10 14-10h16v24H22c-8 0-14-4-14-10v-4z" fill={soft} opacity=".75" />
            <rect x="2" y="32" width="8" height="8" rx="2" fill={teal} />
          </g>
        );
      case 'proszek-obrotowy':
        return (
          <g>
            <rect x="22" y="6" width="20" height="14" rx="4" fill="#cfd8da" />
            <rect x="20" y="18" width="24" height="30" rx="5" fill={teal} />
            <rect x="18" y="46" width="28" height="12" rx="4" fill="#d9433a" />
            <path d="M22 50h20M22 54h20" stroke="#fff" strokeWidth="1.5" opacity=".6" />
          </g>
        );
      case 'proszek-dysk':
        return (
          <g>
            <circle cx="32" cy="34" r="22" fill={teal} />
            <circle cx="32" cy="34" r="14" fill={soft} />
            <rect x="26" y="8" width="12" height="10" rx="3" fill="#cfd8da" />
            <rect x="28" y="30" width="8" height="8" rx="2" fill="#fff" />
          </g>
        );
      case 'kapsulki':
        return (
          <g>
            <path d="M24 8h16v14H24z" fill="#cfd8da" />
            <rect x="18" y="20" width="28" height="34" rx="8" fill={teal} />
            <rect x="12" y="32" width="6" height="10" rx="2" fill={soft} />
            <rect x="46" y="32" width="6" height="10" rx="2" fill={soft} />
            <rect x="26" y="30" width="12" height="16" rx="6" fill="#f2c48d" />
          </g>
        );
      case 'mgielka':
        return (
          <g>
            <rect x="22" y="4" width="20" height="10" rx="3" fill="#cfd8da" />
            <rect x="20" y="12" width="24" height="30" rx="5" fill={teal} />
            <rect x="44" y="22" width="6" height="8" rx="2" fill="#d9433a" />
            <rect x="20" y="40" width="24" height="18" rx="5" fill={soft} opacity=".7" />
          </g>
        );
      default:
        return <circle cx="32" cy="32" r="18" fill={teal} />;
    }
  })();
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="31" fill={soft} opacity=".18" />
      {content}
    </svg>
  );
}
