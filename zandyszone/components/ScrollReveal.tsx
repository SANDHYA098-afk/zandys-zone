'use client';

import { useEffect } from 'react';

// Adds .is-in to every [data-reveal] element on the page the first time it scrolls
// into view. The hidden starting state lives in CSS and only applies while
// html[data-scene] is set (by Shell's inline script), so nothing hides without JS.
export default function ScrollReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }),
      { threshold: 0.25, rootMargin: '0px 0px -8% 0px' },
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
