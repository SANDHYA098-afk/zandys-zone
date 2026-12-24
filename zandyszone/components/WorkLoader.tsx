'use client';

import { useEffect, useState } from 'react';
import { EYE_AHEAD, EYE_BLINK, eyeCell } from './GirlSprite';
import DeskSprite, { ScreenWorks, type DeskFrame, type Work } from './DeskSprite';

// Work page loading screen, seen from behind her laptop: the whole view is the
// laptop's screen (a terminal, then the projects flipping past) and she sits in
// front of it, typing, the lid's back towards the visitor. Then it all fades
// away to reveal the page.
//
// html[data-scene] (set to 'play' before paint by Shell's inline script):
//   play   → loader covers the page, page scroll is locked
//   reveal → loader fades out, the page title comes in
//   done   → loader gone
// A tap or key press skips ahead. Reduced motion: the inline script starts at 'done'.

const COMMAND = 'open ~/work';

export default function WorkLoader({ works }: { works: Work[] }) {
  const [body, setBody] = useState<DeskFrame>('idle');
  const [eye, setEye] = useState(EYE_AHEAD);
  const [typed, setTyped] = useState('');
  const [phase, setPhase] = useState<'boot' | 'type' | 'found' | 'works'>('boot');
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.scene !== 'play') return;
    let alive = true;
    let finished = false;
    const timers: number[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(window.setTimeout(r, ms)));

    const reveal = () => {
      if (finished) return;
      finished = true;
      html.dataset.scene = 'reveal';
      setTimeout(() => (html.dataset.scene = 'done'), 650);
    };

    const skip = () => {
      timers.forEach(clearTimeout);
      reveal();
    };

    const run = async () => {
      await wait(450);
      // type the command, hands alternating, eyes down on her screen
      setPhase('type');
      setEye(eyeCell(1, 1));
      let hand = 0;
      for (let i = 1; i <= COMMAND.length && alive; i++) {
        setTyped(COMMAND.slice(0, i));
        setBody(hand++ % 2 ? 'type-r' : 'type-l');
        await wait(75 + Math.random() * 45);
      }
      setBody('idle');
      await wait(260);
      setPhase('found');
      await wait(520);

      // flip through the projects; she glances up at the visitor
      setPhase('works');
      for (let i = 0; i < works.length && alive; i++) {
        setShown(i);
        if (i === 1) setEye(EYE_AHEAD);
        if (i === 2) setEye(EYE_BLINK);
        if (i === 2) wait(140).then(() => setEye(EYE_AHEAD));
        setBody(i % 2 ? 'type-r' : 'type-l');
        await wait(110);
        setBody('idle');
        await wait(420);
      }
      if (alive) reveal();
    };

    addEventListener('pointerdown', skip);
    addEventListener('keydown', skip);
    run();
    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      removeEventListener('pointerdown', skip);
      removeEventListener('keydown', skip);
    };
  }, [works.length]);

  return (
    <div className="work-loader" aria-hidden="true">
      <div className="loader-screen" data-phase={phase}>
        <div className="loader-term">
          <p className="loader-comment"># opening my workspace…</p>
          <p>
            <span className="screen-prompt">$</span> {typed}
            {phase === 'type' && <span className="screen-caret" />}
          </p>
          {phase !== 'boot' && phase !== 'type' && <p className="screen-ok">{works.length} projects found</p>}
        </div>
        <ScreenWorks works={works} shown={phase === 'works' ? shown : -1} />
      </div>
      <DeskSprite back body={body} eye={eye} />
    </div>
  );
}
