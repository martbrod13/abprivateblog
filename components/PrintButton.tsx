'use client';

export default function PrintButton({ label = '🖨 Drukuj' }: { label?: string }) {
  return (
    <button type="button" className="btn btn-primary" onClick={() => window.print()}>
      {label}
    </button>
  );
}
