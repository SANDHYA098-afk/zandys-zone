'use client';

import { Children, useState } from 'react';

// A pile of photos. Tap (or press Enter/Space) and the top photo slides out,
// then tucks itself in at the back of the pile.
const SLIDE_OUT_MS = 280;

export default function PhotoStack({ children, label }: { children: React.ReactNode; label: string }) {
  const photos = Children.toArray(children);
  const [order, setOrder] = useState(() => photos.map((_, i) => i));
  const [leaving, setLeaving] = useState<number | null>(null);

  const next = () => {
    if (leaving !== null || photos.length < 2) return;
    const top = order[0];
    setLeaving(top);
    window.setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setLeaving(null);
    }, SLIDE_OUT_MS);
  };

  return (
    <div className="photo-stack">
      <button type="button" className="photo-stack-pile" onClick={next} aria-label={`${label}: show next photo`}>
        {photos.map((photo, i) => {
          const depth = order.indexOf(i);
          return (
            <div
              key={i}
              className={`photo-card${leaving === i ? ' is-leaving' : ''}`}
              data-depth={Math.min(depth, 4)}
              style={{ zIndex: leaving === i ? photos.length + 1 : photos.length - depth }}
              aria-hidden={depth !== 0}
            >
              {photo}
            </div>
          );
        })}
      </button>
      <p className="photo-stack-hint" aria-live="polite">
        Tap to shuffle · {order[0] + 1} / {photos.length}
      </p>
    </div>
  );
}
