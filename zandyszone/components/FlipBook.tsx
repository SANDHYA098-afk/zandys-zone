'use client';

import { useEffect, useRef } from 'react';

// The sketchbook as an open notebook that turns its pages as you scroll.
//
// The section is several screens tall; the book stays pinned in the middle of the
// screen (position: sticky) while you scroll through it, and the scroll distance
// drives the page turns: each sheet swings over from the right-hand side to the
// left, around the spine. Scroll back up and the pages turn back.
//
// Spread k shows a note on the left (what sketch k is, its page number) and
// sketch k on the right. So sheet k has sketch k on its front and the note for
// sketch k + 1 on its back; the very first note sits under all the sheets.
// Phones show only the right-hand page, and the turned pages swing away to the left.

export type Sketch = { src: string; title: string; note: string; alt: string };

const SCREENS_PER_TURN = 0.85; // scroll distance per page turn, in screen heights

export default function FlipBook({ sketches }: { sketches: Sketch[] }) {
  const root = useRef<HTMLDivElement>(null);
  const turns = sketches.length - 1; // the last sketch stays open on the right

  useEffect(() => {
    const el = root.current!;
    const sheets = [...el.querySelectorAll<HTMLElement>('.fb-sheet')];
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - innerHeight; // how far the pinned book travels
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) * turns : 0;
      let current = 0;
      sheets.forEach((s, k) => {
        const t = Math.min(1, Math.max(0, p - k));
        // ease in and out, so each page lifts, swings, and settles
        const e = t * t * (3 - 2 * t);
        s.style.setProperty('--turn', e.toFixed(4));
        // unturned sheets: lower k on top; turned sheets: higher k on top
        s.style.zIndex = String(t >= 1 ? 100 + k : t > 0 ? 300 : 200 - k);
        if (t >= 0.5) current = k + 1;
      });
      el.dataset.page = String(current);
      el.style.setProperty('--progress', (p / Math.max(1, turns)).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, [turns]);

  const note = (i: number) => (
    <div className="fb-note">
      <p className="fb-note-num">p. {String(i + 1).padStart(2, '0')}</p>
      <p className="fb-note-title">{sketches[i].title}</p>
      <p className="fb-note-text">{sketches[i].note}</p>
    </div>
  );

  return (
    <div className="flipbook" ref={root} style={{ height: `${100 + turns * SCREENS_PER_TURN * 100}vh` }} data-page="0">
      <div className="fb-stage">
        <div className="fb-book" role="group" aria-label="Sketchbook">
          {/* left-hand page under everything: the note for the first sketch */}
          <div className="fb-page fb-left">{note(0)}</div>
          {sketches.map((s, k) => (
            <div key={s.src} className="fb-sheet" style={{ zIndex: 200 - k }}>
              <div className="fb-page fb-face fb-front">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={s.alt} loading={k < 2 ? 'eager' : 'lazy'} />
                <span className="fb-num">{String(k + 1).padStart(2, '0')}</span>
              </div>
              <div className="fb-page fb-face fb-back">{k + 1 < sketches.length && note(k + 1)}</div>
            </div>
          ))}
          <span className="fb-spine" aria-hidden="true" />
        </div>
        <ol className="fb-caption" aria-hidden="true">
          {sketches.map((s, i) => (
            <li key={s.src} data-i={i}>
              <strong>{s.title}</strong> · p. {String(i + 1).padStart(2, '0')} of {String(sketches.length).padStart(2, '0')}
            </li>
          ))}
        </ol>
        <div className="fb-progress" aria-hidden="true"><span /></div>
      </div>
    </div>
  );
}
