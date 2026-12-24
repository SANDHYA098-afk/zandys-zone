import type { Metadata } from 'next';
import Shell from '@/components/Shell';
import Hero from '@/components/Hero';
import FlipBook from '@/components/FlipBook';
import { beyond, sketchbook } from '@/content/site';

export const metadata: Metadata = { title: 'Sketchbook' };

// Sketchbook: the title on one line, then a notebook whose pages turn, right to
// left, as you scroll down.
export default function Sketchbook() {
  return (
    <Shell active="sketchbook">
      <Hero
        compact
        eyebrow="| Gallery"
        titleClassName="one-line-title"
        title={<>Carbon copies of my <span className="mark">sketchbook.</span></>}
        lede={beyond.sketching.text}
        cta={{ href: '#pages', label: 'Flip through' }}
      />

      <section id="pages" aria-label="Sketchbook pages">
        <FlipBook sketches={sketchbook.sketches} />
      </section>
    </Shell>
  );
}
