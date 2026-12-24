// The main mascot's pixel layers, stacked on one 50 × 82 canvas (sprites from
// mascots/girl/make_girl.py). Purely visual: whoever renders it picks the body
// frame and the eye cell. Size it with CSS width on .girl (aspect ratio is fixed).

export const GIRL_SRC = '/mascot/girl/';
export const EYE_AHEAD = 4; // eye sheet: cells 0–8 are gaze (row-major, up-left → down-right), 9 is a blink
export const EYE_BLINK = 9;

/** Eye cell for a direction: dx, dy each -1, 0 or 1. */
export const eyeCell = (dx: number, dy: number) => (dy + 1) * 3 + (dx + 1);

export default function GirlSprite({
  frames,
  body,
  eye = EYE_AHEAD,
  eyes = true,
  star,
  className = '',
  children,
}: {
  frames: readonly string[]; // body frames to preload, e.g. ['idle', 'wave-1']
  body: string;
  eye?: number;
  eyes?: boolean; // hide the eye layer (wave frames draw a hand across it)
  star?: boolean; // undefined: no star layer at all
  className?: string;
  children?: React.ReactNode; // extra layers on top of the eyes (e.g. the student's glasses)
}) {
  return (
    <div className={`girl ${className}`} data-star={star || undefined} aria-hidden="true">
      {star !== undefined && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="girl-star" src={`${GIRL_SRC}girl-star.png`} alt="" width={50} height={82} />
      )}
      {frames.map((f) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={f} className={`girl-body${f === body ? ' on' : ''}`} src={`${GIRL_SRC}girl-${f}.png`} alt="" width={50} height={82} />
      ))}
      {eyes && <span className="girl-eyes" style={{ backgroundPositionX: `${(eye * 100) / 9}%` }} />}
      {children}
    </div>
  );
}
