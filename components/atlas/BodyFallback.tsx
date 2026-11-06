// Wersja zapasowa, gdy przeglądarka nie obsługuje WebGL (grafiki 3D).

export default function BodyFallback() {
  return (
    <div className="stage-fallback">
      <div>
        <svg viewBox="0 0 120 260" aria-hidden="true" style={{ margin: '0 auto 1rem', height: 300 }}>
          <g fill="none" stroke="#8fd3c9" strokeWidth="2" opacity=".8">
            <ellipse cx="60" cy="24" rx="15" ry="18" />
            <path d="M53 41v8h14v-8" />
            <path d="M32 58c4-6 14-9 28-9s24 3 28 9l4 50-10 2-4-40M32 58l-4 50 10 2 4-40" />
            <path d="M38 70c-2 20 0 40 4 54h36c4-14 6-34 4-54" />
            <path d="M42 124l-4 64-2 60h12l6-58 6-40 6 40 6 58h12l-2-60-4-64" />
          </g>
          <ellipse cx="52" cy="78" rx="8" ry="16" fill="#5aa2c8" opacity=".7" />
          <ellipse cx="68" cy="78" rx="8" ry="16" fill="#5aa2c8" opacity=".7" />
          <ellipse cx="64" cy="84" rx="6" ry="7" fill="#d9433a" />
          <ellipse cx="54" cy="104" rx="10" ry="6" fill="#b04f39" />
          <ellipse cx="68" cy="106" rx="6" ry="7" fill="#d9973f" />
          <ellipse cx="60" cy="24" rx="10" ry="10" fill="#e39aac" opacity=".8" />
        </svg>
        <p style={{ maxWidth: 320, margin: '0 auto', color: '#c9d5d6' }}>
          Twoja przeglądarka nie wyświetla grafiki 3D. Wszystkie narządy znajdziesz na liście poniżej.
        </p>
      </div>
    </div>
  );
}
