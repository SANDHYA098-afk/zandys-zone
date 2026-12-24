'use client';

import { useEffect, useRef, useState } from 'react';
import GirlSprite, { EYE_AHEAD, EYE_BLINK } from './GirlSprite';

// Main mascot on the About intro. Pixel sprites from mascots/girl/make_girl.py.
//
//   1. waits until the greeting has finished typing (html[data-intro] → 'done')
//   2. waves, and the star pops above her head
//   3. then her eyes follow the pointer, and she blinks now and then
//
// Layers share one 50 × 82 canvas: the body frame (idle or a wave frame), the
// eyes (a 10-cell sheet: 9 gaze directions + a blink) and the star.

const BODY = ['idle', 'wave-1', 'wave-2', 'wave-3'] as const;
type Body = (typeof BODY)[number];

// raise, wave back and forth, lower
const WAVE: Body[] = ['wave-3', 'wave-1', 'wave-2', 'wave-1', 'wave-2', 'wave-1', 'wave-2', 'wave-1', 'wave-3', 'idle'];
const WAVE_STEP = 170; // ms per frame
const DEAD_ZONE = 48; // px around the eyes where she keeps looking straight ahead

export default function GirlMascot() {
  const root = useRef<HTMLDivElement>(null);
  const [body, setBody] = useState<Body>('idle');
  const [gaze, setGaze] = useState(EYE_AHEAD);
  const [blink, setBlink] = useState(false);
  const [star, setStar] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    let tracking = false;
    let idleTimer = 0;

    const onMove = (e: PointerEvent) => {
      const el = root.current;
      if (!tracking || !el) return;
      const r = el.getBoundingClientRect();
      // eyes sit about 40% down the sprite
      const vx = e.clientX - (r.left + r.width / 2);
      const vy = e.clientY - (r.top + r.height * 0.42);
      const dx = Math.abs(vx) < DEAD_ZONE ? 0 : Math.sign(vx);
      const dy = Math.abs(vy) < DEAD_ZONE ? 0 : Math.sign(vy);
      setGaze((dy + 1) * 3 + (dx + 1));
      // drift back to the visitor if the pointer goes quiet
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setGaze(EYE_AHEAD), 4000);
    };

    const blinkLoop = () => {
      later(() => {
        setBlink(true);
        later(() => {
          setBlink(false);
          blinkLoop();
        }, 140);
      }, 2600 + Math.random() * 3200);
    };

    const start = () => {
      // let her fade in first (see .intro-mascot in globals.css)
      const wave = reduce ? [] : WAVE;
      const t0 = 650;
      later(() => setStar(true), t0);
      wave.forEach((f, i) => later(() => setBody(f), t0 + i * WAVE_STEP));
      later(() => {
        setBody('idle');
        tracking = true;
        if (!reduce) blinkLoop();
      }, t0 + wave.length * WAVE_STEP);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerdown', onMove);

    let mo: MutationObserver | null = null;
    if (html.dataset.intro === 'play') {
      mo = new MutationObserver(() => {
        if (html.dataset.intro !== 'play') {
          mo?.disconnect();
          start();
        }
      });
      mo.observe(html, { attributes: true, attributeFilter: ['data-intro'] });
    } else {
      start();
    }

    return () => {
      mo?.disconnect();
      timers.forEach(clearTimeout);
      window.clearTimeout(idleTimer);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
    };
  }, []);

  return (
    <div ref={root}>
      <GirlSprite frames={BODY} body={body} eye={blink ? EYE_BLINK : gaze} eyes={body === 'idle'} star={star} />
    </div>
  );
}
