'use client';

import { useEffect, useRef } from 'react';

// A game-style mouse pointer for the whole site: a chunky, smooth arrow about
// 1.5× the usual size. It leans into the direction the mouse moves and springs
// back, lights up (lime, slightly bigger) over anything clickable, and squashes
// with a ring burst on click.
//
// Only for a real mouse (pointer: fine): touch screens keep their own behaviour.
// With reduced motion it still replaces the pointer, but doesn't lean or burst.
// Until this runs, or without JavaScript, the normal pointer shows.

const CLICKABLE = 'a, button, [role="button"], summary, label, select, .work-loader, .photo-stack-pile';
const TEXT = 'input, textarea, [contenteditable="true"]';
const MAX_TILT = 14; // degrees

export default function GameCursor() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return;
    const el = root.current!;
    const html = document.documentElement;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    html.classList.add('game-cursor-on');

    let x = -100;
    let y = -100;
    let lastX = 0;
    let tilt = 0;
    let target = 0;
    let raf = 0;

    const draw = () => {
      raf = 0;
      // lean towards the movement, then ease back upright
      tilt += (target - tilt) * 0.25;
      target *= 0.8;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt.toFixed(2)}deg)`;
      if (Math.abs(tilt) > 0.05 || Math.abs(target) > 0.05) raf = requestAnimationFrame(draw);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      if (!still) target = Math.max(-MAX_TILT, Math.min(MAX_TILT, target + (x - lastX) * 0.5));
      lastX = x;
      el.dataset.show = '';
      const t = e.target as Element | null;
      el.dataset.mode = t?.closest(TEXT) ? 'text' : t?.closest(CLICKABLE) ? 'hover' : 'idle';
      kick();
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      el.dataset.down = '';
      if (still) return;
      const ring = document.createElement('span');
      ring.className = 'gc-ring';
      ring.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      document.body.appendChild(ring);
      ring.addEventListener('animationend', () => ring.remove());
    };
    const onUp = () => delete el.dataset.down;
    const onLeave = () => delete el.dataset.show;

    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('pointerdown', onDown, { passive: true });
    addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    addEventListener('blur', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove('game-cursor-on');
      removeEventListener('pointermove', onMove);
      removeEventListener('pointerdown', onDown);
      removeEventListener('pointerup', onUp);
      document.removeEventListener('pointerleave', onLeave);
      removeEventListener('blur', onLeave);
    };
  }, []);

  return (
    <div className="game-cursor" ref={root} aria-hidden="true">
      <svg className="gc-arrow" viewBox="0 0 32 40" width="32" height="40">
        <defs>
          <linearGradient id="gc-fill" x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--gc-top)' }} />
            <stop offset="1" style={{ stopColor: 'var(--gc-bottom)' }} />
          </linearGradient>
        </defs>
        {/* body: a rounded arrow, tip at (3, 3) = the click point */}
        <path
          d="M3 3 L3 31 Q3 33.5 5 32 L11.5 26 L16 35.5 Q17 37.5 19 36.6 L22 35.2 Q24 34.2 23 32.3 L18.6 23.4 L27.2 22.6 Q29.6 22.3 28 20.6 L5.2 1.9 Q3 0.6 3 3 Z"
          fill="url(#gc-fill)"
          stroke="#141414"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* glossy highlight along the left edge */}
        <path d="M6.6 8.5 L6.6 22" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".85" />
        <circle cx="6.6" cy="25.4" r="1.3" fill="#fff" opacity=".85" />
      </svg>
      <span className="gc-caret" />
    </div>
  );
}
