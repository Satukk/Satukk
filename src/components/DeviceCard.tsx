'use client';

import type { ReactNode } from 'react';
import { Toggle } from './Toggle';

interface Props {
  name: string; sub: string; on: boolean; icon: ReactNode; onToggle: () => void;
  /** Satir yerlesimi: parlaklik cubugu icin ekstra icerik */
  children?: ReactNode;
}

/** Oda / priz karti. Tum kart tiklanabilir; erisilebilirlik icin anahtar (switch) rolu anahtar dugmesindedir. */
export function DeviceCard({ name, sub, on, icon, onToggle, children }: Props) {
  return (
    <div className="device-card" data-on={on} onClick={onToggle} style={{ cursor: 'pointer' }}>
      <span className="device-tile" aria-hidden="true">{icon}</span>
      <span className="device-text">
        <span className="device-name">{name}</span>
        <span className="device-sub" aria-live="polite">{sub}</span>
      </span>
      {children}
      <Toggle on={on} onChange={onToggle} label={name} />
    </div>
  );
}
