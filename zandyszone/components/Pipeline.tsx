'use client';

import { useEffect, useRef, useState } from 'react';
import GirlSprite, { EYE_AHEAD, eyeCell } from './GirlSprite';

// Internships as a winding road. As the page scrolls, the mascot walks down the
// road (she stays around 60% down the screen), and each internship is revealed
// when she reaches its milestone. Scrolling down, she walks towards the visitor;
// scrolling back up, she turns and walks away up the road (her back view); when
// the scrolling stops she turns round to face the screen again.
//
// The road is an SVG path rebuilt from the layout whenever it changes size: on
// wide screens it snakes between cards placed on alternating sides; on phones it
// runs down the left edge with a gentle wiggle.

const FRAMES = ['idle', 'walk-l', 'walk-r', 'back-idle', 'back-walk-l', 'back-walk-r'] as const;
type Step = 'idle' | 'walk-l' | 'walk-r';
type Facing = 'front' | 'back';
const STEP_PX = 22; // distance per walk frame
const REST_MS = 320; // no scrolling for this long = she has stopped
const TURN_MS = 220; // the about-turn: she squeezes to a sliver, and the view swaps halfway

type Pt = { x: number; y: number };

export default function Pipeline({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const walker = useRef<HTMLDivElement>(null);
  const [d, setD] = useState('');
  const [marks, setMarks] = useState<Pt[]>([]);
  const [step, setStep] = useState<Step>('idle');
  const [facing, setFacing] = useState<Facing>('front');
  const [eye, setEye] = useState(EYE_AHEAD);

  useEffect(() => {
    const el = root.current!;
    const stops = () => [...el.querySelectorAll<HTMLElement>('.road-stop')];
    let raf = 0;
    let len = 0;
    let last: Pt | null = null;
    let walked = 0;
    let rest = 0;
    let turnTimer = 0;
    let face: Facing = 'front';

    const turn = (to: Facing) => {
      if (to === face) return;
      face = to;
      const g = walker.current?.firstElementChild as HTMLElement | null;
      if (!g || matchMedia('(prefers-reduced-motion: reduce)').matches) return setFacing(to);
      g.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(.12)', offset: 0.5 }, { transform: 'scaleX(1)' }], { duration: TURN_MS, easing: 'ease-in-out' });
      window.clearTimeout(turnTimer);
      turnTimer = window.setTimeout(() => setFacing(face), TURN_MS / 2);
    };

    // ── build the road from where the cards are ──
    const layout = () => {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const wide = W >= 760;
      const pts: Pt[] = [{ x: wide ? W / 2 : 34, y: 0 }];
      const ms: Pt[] = [];
      stops().forEach((s, i) => {
        const top = s.offsetTop;
        const mark = top + Math.min(s.offsetHeight / 2, 90);
        if (wide) {
          // runs straight down beside the card, on the side away from it, and
          // only swings across in the gap between cards
          const x = s.dataset.side === 'left' ? W * 0.8 : W * 0.2;
          pts.push({ x, y: top }, { x, y: top + s.offsetHeight });
          ms.push({ x, y: mark });
        } else {
          const x = i % 2 ? 30 : 38;
          pts.push({ x, y: mark });
          ms.push({ x, y: mark });
        }
      });
      pts.push({ x: wide ? W / 2 : 34, y: H });
      let p = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const m = (b.y - a.y) / 2;
        p += ` C ${a.x} ${a.y + m}, ${b.x} ${b.y - m}, ${b.x} ${b.y}`;
      }
      setD(p);
      setMarks(ms);
      el.dataset.ready = '';
    };

    // point on the road at height y (the road only ever goes downwards)
    const pointAtY = (y: number): Pt => {
      const pe = path.current!;
      let lo = 0;
      let hi = len;
      for (let i = 0; i < 22; i++) {
        const mid = (lo + hi) / 2;
        if (pe.getPointAtLength(mid).y < y) lo = mid;
        else hi = mid;
      }
      const q = pe.getPointAtLength(hi);
      return { x: q.x, y: q.y };
    };

    const update = () => {
      raf = 0;
      const pe = path.current;
      const wk = walker.current;
      if (!pe || !wk || !pe.getAttribute('d')) return;
      len = pe.getTotalLength();
      const r = el.getBoundingClientRect();
      const h = wk.offsetHeight;
      const y = Math.min(r.height - 4, Math.max(h * 0.85, innerHeight * 0.6 - r.top));
      const pt = pointAtY(y);
      // feet on the road
      wk.style.transform = `translate(${pt.x - wk.offsetWidth / 2}px, ${pt.y - h}px)`;

      stops().forEach((s) => s.classList.toggle('is-in', pt.y >= s.offsetTop + 24));
      el.querySelectorAll<SVGCircleElement>('.road-mark').forEach((m) => m.classList.toggle('is-in', pt.y >= Number(m.getAttribute('cy')) - 2));

      if (last) {
        const dx = pt.x - last.x;
        const dy = pt.y - last.y;
        const moved = Math.hypot(dx, dy);
        if (moved > 0.5) {
          walked += moved;
          const walk: Step[] = ['walk-l', 'idle', 'walk-r', 'idle'];
          setStep(walk[Math.floor(walked / STEP_PX) % 4]);
          // down the road: facing the visitor; back up it: her back to them
          if (Math.abs(dy) > 0.3) turn(dy > 0 ? 'front' : 'back');
          // look where she's heading
          setEye(Math.abs(dx) > Math.abs(dy) ? eyeCell(Math.sign(dx), 0) : eyeCell(0, Math.sign(dy)));
          window.clearTimeout(rest);
          rest = window.setTimeout(() => {
            setStep('idle');
            setEye(EYE_AHEAD);
            turn('front');
          }, REST_MS);
        }
      }
      last = pt;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const ro = new ResizeObserver(() => {
      layout();
      last = null;
      onScroll();
    });
    ro.observe(el);
    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(rest);
      window.clearTimeout(turnTimer);
      ro.disconnect();
      removeEventListener('scroll', onScroll);
    };
  }, []);

  // once the road is drawn, place her on it
  useEffect(() => {
    if (d) dispatchEvent(new Event('scroll'));
  }, [d]);

  return (
    <div className="road" ref={root}>
      <svg className="road-svg" aria-hidden="true">
        <path className="road-edge" d={d} />
        <path className="road-surface" d={d} ref={path} />
        <path className="road-line" d={d} />
        {marks.map((m, i) => (
          <circle key={i} className="road-mark" cx={m.x} cy={m.y} r="9" />
        ))}
      </svg>
      <div className="road-walker" ref={walker} aria-hidden="true">
        <GirlSprite frames={FRAMES} body={facing === 'back' ? `back-${step}` : step} eye={eye} eyes={facing === 'front'} />
      </div>
      <div className="road-stops">{children}</div>
    </div>
  );
}
