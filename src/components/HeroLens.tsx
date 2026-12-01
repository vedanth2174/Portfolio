'use client';

import type { PointerEvent, ReactNode } from 'react';

export function HeroLens({ children }: { children: ReactNode }) {
  function moveLens(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return;

    const surface = event.currentTarget;
    const bounds = surface.getBoundingClientRect();
    surface.style.setProperty('--lens-x', `${event.clientX - bounds.left}px`);
    surface.style.setProperty('--lens-y', `${event.clientY - bounds.top}px`);
    surface.dataset.lensActive = 'true';
  }

  return (
    <div
      className="hero-lens"
      onPointerMove={moveLens}
      onPointerLeave={(event) => delete event.currentTarget.dataset.lensActive}
    >
      {children}
      <span className="hero-lens-window" aria-hidden="true" />
    </div>
  );
}
