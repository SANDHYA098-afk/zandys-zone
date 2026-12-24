'use client';

import { useEffect, useRef, useState } from 'react';
import { EYE_AHEAD, EYE_BLINK, eyeCell } from './GirlSprite';
import DeskSprite, { type DeskFrame } from './DeskSprite';

// The same desk mascot, staying in the Work hero after the loading screen:
// the laptop turned round (its back panel to the visitor), she types in short
// bursts, and between bursts her eyes follow the pointer. Reduced motion: she
// sits still.

const DEAD_ZONE = 48; // px around her eyes where she keeps looking straight ahead

export default function HeroDesk() {
  const root = useRef<HTMLDivElement>(null);
  const [body, setBody] = useState<DeskFrame>('idle');
  const [eye, setEye] = useState(EYE_AHEAD);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers: number[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(window.setTimeout(r, ms)));
    let alive = true;
    let typing = false;
    let gaze = EYE_AHEAD;

    const onMove = (e: PointerEvent) => {
      const el = root.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vx = e.clientX - (r.left + r.width * 0.49);
      const vy = e.clientY - (r.top + r.height * 0.43);
      gaze = eyeCell(Math.abs(vx) < DEAD_ZONE ? 0 : Math.sign(vx), Math.abs(vy) < DEAD_ZONE ? 0 : Math.sign(vy));
      if (!typing) setEye(gaze);
    };

    const loop = async () => {
      // wait for the loading screen to finish
      while (alive && document.documentElement.dataset.scene === 'play') await wait(200);
      let n = 0;
      while (alive) {
        await wait(1400 + Math.random() * 1600);
        if (!alive) return;
        // a burst of typing, eyes on the screen
        typing = true;
        setEye(eyeCell(1, 1));
        const keys = 6 + Math.floor(Math.random() * 8);
        for (let k = 0; k < keys && alive; k++) {
          setBody(k % 2 ? 'type-r' : 'type-l');
          await wait(90 + Math.random() * 60);
        }
        setBody('idle');
        await wait(300);
        typing = false;
        setEye(gaze);
        // a blink now and then
        if (++n % 2 === 0) {
          await wait(700);
          setEye(EYE_BLINK);
          await wait(140);
          setEye(gaze);
        }
      }
    };

    addEventListener('pointermove', onMove);
    loop();
    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div className="hero-desk" ref={root}>
      <DeskSprite back body={body} eye={eye} />
    </div>
  );
}
