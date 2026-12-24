'use client';

import { Children, useRef, useState } from 'react';

// "What I learned & did": the write-up on the left, a pile of photos on the
// right, one photo per item. Tap the pile, swipe it, or press Enter/Space on it
// and the top photo slides out and tucks in at the back; the text beside it
// changes to match the new top photo. The numbered dots jump straight to an item.

const SLIDE_OUT_MS = 280;
const SWIPE_PX = 40;

type Item = { title: string; text: string };

export default function LearnedDeck({ items, children }: { items: Item[]; children: React.ReactNode }) {
  const photos = Children.toArray(children);
  const n = photos.length;
  const [order, setOrder] = useState(() => photos.map((_, i) => i));
  const [leaving, setLeaving] = useState<number | null>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const top = order[0];
  const item = items[top];

  const next = () => {
    if (leaving !== null || n < 2) return;
    setLeaving(top);
    window.setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setLeaving(null);
    }, SLIDE_OUT_MS);
  };
  // jump to an item: rotate the pile so it's on top, keeping the rest in turn
  const show = (i: number) => {
    if (leaving !== null || i === top) return;
    setOrder((o) => {
      const at = o.indexOf(i);
      return [...o.slice(at), ...o.slice(0, at)];
    });
  };

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY };
    swiped.current = false;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(e.clientY - d.y)) {
      swiped.current = true;
      next();
    }
  };
  const onClick = () => {
    if (swiped.current) return void (swiped.current = false); // the swipe already moved it on
    next();
  };

  return (
    <div className="learned-deck">
      <div className="learned-copy" aria-live="polite">
        <p className="learned-count">
          {String(top + 1).padStart(2, '0')} <span>/ {String(n).padStart(2, '0')}</span>
        </p>
        <div key={top} className="learned-text">
          <h4 className="learned-title">{item?.title}</h4>
          <p className="muted">{item?.text}</p>
        </div>
        <div className="learned-dots" role="group" aria-label="Choose an item">
          {items.map((it, i) => (
            <button
              key={it.title}
              type="button"
              className={`learned-dot${i === top ? ' on' : ''}`}
              aria-label={it.title}
              aria-pressed={i === top}
              onClick={() => show(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="photo-stack">
        <button
          type="button"
          className="photo-stack-pile"
          onClick={onClick}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (drag.current = null)}
          aria-label="Show the next item and photo"
        >
          {photos.map((photo, i) => {
            const depth = order.indexOf(i);
            return (
              <div
                key={i}
                className={`photo-card${leaving === i ? ' is-leaving' : ''}`}
                data-depth={Math.min(depth, 4)}
                style={{ zIndex: leaving === i ? n + 1 : n - depth }}
                aria-hidden={depth !== 0}
              >
                {photo}
              </div>
            );
          })}
        </button>
        <p className="photo-stack-hint">Tap or swipe for the next one</p>
      </div>
    </div>
  );
}
