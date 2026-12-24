'use client';

import { useEffect, useRef, useState } from 'react';
import GirlSprite, { EYE_AHEAD, EYE_BLINK, GIRL_SRC, eyeCell } from './GirlSprite';

// The main mascot as a student (cap, glasses, a book; sprites from
// mascots/girl/make_student.py), for the Academics section. While she's on
// screen she reads: her eyes run along the lines, she turns a page now and then,
// and every so often she glances up at the visitor and blinks. Point at her and
// she looks up from the book. Reduced motion: she just reads, still.

const FRAMES = ['student-read', 'student-turn-1', 'student-turn-2'] as const;
type Frame = (typeof FRAMES)[number];

const READ_L = eyeCell(-1, 1);
const READ_R = eyeCell(1, 1);

export default function StudyMascot() {
  const root = useRef<HTMLDivElement>(null);
  const [body, setBody] = useState<Frame>('student-read');
  const [eye, setEye] = useState(READ_L);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = root.current!;
    const timers: number[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(window.setTimeout(r, ms)));
    let alive = true;
    let visible = false;
    let looking = false; // the pointer is on her: she looks up
    let running = false;

    const look = (cell: number) => {
      if (!looking) setEye(cell);
    };

    const loop = async () => {
      if (running) return;
      running = true;
      let n = 0;
      while (alive && visible) {
        // read a few lines: eyes left → right, a beat on each
        for (let line = 0; line < 3 && alive && visible; line++) {
          look(READ_L);
          await wait(650);
          look(READ_R);
          await wait(750);
        }
        if (!alive || !visible) break;
        // turn the page
        setBody('student-turn-1');
        await wait(170);
        setBody('student-turn-2');
        await wait(170);
        setBody('student-read');
        await wait(350);
        // every other page, a glance up and a blink
        if (++n % 2 === 0) {
          look(EYE_AHEAD);
          await wait(900);
          look(EYE_BLINK);
          await wait(140);
          look(EYE_AHEAD);
          await wait(600);
        }
      }
      running = false;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) loop();
    });
    io.observe(el);

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      looking = true;
      setEye(EYE_AHEAD);
      el.dataset.looking = '';
    };
    const onLeave = () => {
      looking = false;
      setEye(READ_L);
      delete el.dataset.looking;
    };
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      io.disconnect();
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="study-mascot" ref={root}>
      <GirlSprite frames={FRAMES} body={body} eye={eye}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="girl-glasses" src={`${GIRL_SRC}girl-student-glasses.png`} alt="" width={50} height={82} />
      </GirlSprite>
    </div>
  );
}
