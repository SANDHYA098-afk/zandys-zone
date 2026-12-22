'use client';

import { useEffect, useRef } from 'react';

// Intro greeting typed out one letter at a time; the name is in the accent colour.
//
// How the states work (set on <html data-intro> by the script in Shell, before paint):
//   play → letters start hidden and get typed in; the menu waits off-screen
//   done → typing finished; the menu slides/pops in (CSS in globals.css)
// Without JavaScript nothing is hidden, so the full greeting always reads.

type Part = { text: string; name?: boolean; br?: boolean };

const chars = (parts: Part[]) =>
  parts.map((p, i) =>
    p.br ? (
      // wrapped like a letter, so the line break only appears once it's "typed"
      <span key={i} className="ch">
        <br />
      </span>
    ) : (
      <span key={i} className={p.name ? 'intro-name' : undefined}>
        {[...p.text].map((c, j) => (
          <span key={j} className="ch">{c}</span>
        ))}
      </span>
    ),
  );

export default function TypeIntro({ parts }: { parts: Part[] }) {
  const typed = useRef<HTMLSpanElement>(null);
  const label = parts.map((p) => (p.br ? ' ' : p.text)).join('');

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== 'play' || !typed.current) return;
    const letters = [...typed.current.querySelectorAll<HTMLSpanElement>('.ch')];
    let i = 0;
    let timer = 0;

    const finish = () => {
      window.clearTimeout(timer);
      letters.forEach((l) => l.classList.add('on'));
      root.dataset.intro = 'done';
      window.removeEventListener('keydown', finish);
      window.removeEventListener('pointerdown', finish);
    };
    const tick = () => {
      if (i >= letters.length) return finish();
      const letter = letters[i++];
      letter.classList.add('on');
      const pause = letter.textContent === ',' ? 380 : 0;
      timer = window.setTimeout(tick, 55 + Math.random() * 45 + pause);
    };

    // Any tap or key press skips straight to the end.
    window.addEventListener('keydown', finish);
    window.addEventListener('pointerdown', finish);
    timer = window.setTimeout(tick, 550);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', finish);
      window.removeEventListener('pointerdown', finish);
    };
  }, []);

  return (
    <h1 className="intro-title" aria-label={label}>
      {/* invisible copy that reserves the final size, so nothing jumps while typing */}
      <span className="intro-ghost" aria-hidden="true">{chars(parts)}</span>
      <span className="intro-typed" aria-hidden="true" ref={typed}>
        {chars(parts)}
        <span className="caret" />
      </span>
    </h1>
  );
}
