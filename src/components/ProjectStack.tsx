'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export function ProjectStack({ children }: { children: ReactNode }) {
  const stack = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = stack.current;
    if (!container) return;

    const cards = Array.from(container.children) as HTMLElement[];
    const observer = new ResizeObserver(() => {
      const height = Math.max(...cards.map((card) => card.offsetHeight));
      container.style.setProperty('--stack-height', `${height}px`);
    });

    for (const card of cards) observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return <div className="projects" ref={stack}>{children}</div>;
}
