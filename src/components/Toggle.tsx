'use client';

export function Toggle({ on, onChange, label, id }: { on: boolean; onChange: () => void; label: string; id?: string }) {
  return (
    <span className="toggle-wrap">
      <button id={id} type="button" role="switch" aria-checked={on} aria-label={label} className="toggle" onClick={(e) => { e.stopPropagation(); onChange(); }} />
    </span>
  );
}
