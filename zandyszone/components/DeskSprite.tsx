import { forwardRef } from 'react';
import { GIRL_SRC, EYE_AHEAD } from './GirlSprite';
import { DESK, EYES, SCREEN } from './deskScreen';

// The mascot at her desk (sprites from mascots/girl/make_desk.py): body frame,
// eye overlay, and the laptop screen, which shows whatever `children` are,
// drawn at 220 × 110 and scaled into the lid's slanted shape. Size with CSS
// (--k on .desk = screen pixels per art pixel). With `back`, the laptop is turned
// round: the lid's back faces the viewer and there is no screen to draw on.

export const DESK_FRAMES = ['idle', 'type-l', 'type-r'] as const;
export type DeskFrame = (typeof DESK_FRAMES)[number];

export type Work = { title: string; kind: string };

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

/** The project cards the screen flips through; `shown` is the visible one (or -1). */
export function ScreenWorks({ works, shown }: { works: Work[]; shown: number }) {
  return (
    <>
      {works.map((w, i) => (
        <div key={w.title} className={`screen-work screen-work-${i % 4}${i === shown ? ' on' : ''}`}>
          <span className="screen-work-num">{String(i + 1).padStart(2, '0')}</span>
          <strong>{w.title}</strong>
          <span>{w.kind}</span>
        </div>
      ))}
    </>
  );
}

type Props = { body: DeskFrame; eye?: number; back?: boolean; className?: string; children?: React.ReactNode };

const DeskSprite = forwardRef<HTMLDivElement, Props>(
  function DeskSprite({ body, eye = EYE_AHEAD, back = false, className = '', children }, screenRef) {
    const set = back ? 'desk-back-' : 'desk-';
    return (
      <div className={`desk ${className}`} aria-hidden="true">
        {DESK_FRAMES.map((f) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={f} className={`desk-frame${f === body ? ' on' : ''}`} src={`${GIRL_SRC}${set}${f}.png`} alt="" width={DESK.w} height={DESK.h} />
        ))}
        <span
          className="desk-eyes"
          style={{
            left: pct(EYES.x, DESK.w),
            top: pct(EYES.y, DESK.h),
            width: pct(EYES.w, DESK.w),
            height: pct(EYES.h, DESK.h),
            backgroundPositionX: `${(eye * 100) / 9}%`,
          }}
        />
        {!back && (
        <div
          className="desk-screen"
          ref={screenRef}
          style={{ left: pct(SCREEN.x, DESK.w), top: pct(SCREEN.y, DESK.h), width: pct(SCREEN.w, DESK.w), height: pct(SCREEN.h, DESK.h), clipPath: SCREEN.clip }}
        >
          <div className="screen-ui">{children}</div>
        </div>
        )}
      </div>
    );
  },
);
export default DeskSprite;
