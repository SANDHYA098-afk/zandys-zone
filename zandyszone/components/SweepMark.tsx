'use client';

import { useEffect, useRef } from 'react';

// Yellow highlight that sweeps across the text, first word to last, the first
// time it scrolls into view. Styles: .mark.is-armed / .is-in in globals.css.
export default function SweepMark({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add('is-armed');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add('is-in');
        io.disconnect();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <span ref={ref} className="mark">{children}</span>;
}
