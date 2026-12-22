import type { Metadata } from 'next';
import Shell from '@/components/Shell';
import Hero from '@/components/Hero';
import Frame from '@/components/Frame';
import { beyond, sketchbook } from '@/content/site';

export const metadata: Metadata = { title: 'Sketchbook' };

export default function Sketchbook() {
  return (
    <Shell active="sketchbook">
      <Hero
        compact
        eyebrow="| Gallery"
        title={<>Carbon copies of my <span className="mark">sketchbook.</span></>}
        lede={beyond.sketching.text}
        cta={{ href: '#pages', label: 'Flip through' }}
      />

      <section className="section" id="pages" style={{ paddingLeft: 0, paddingRight: 0 }}>
        <div className="wrap" style={{ padding: '0 var(--pad-x)', marginBottom: 28 }}>
          <p className="muted">Scroll sideways →</p>
        </div>
        <div className="strip" tabIndex={0} aria-label="Sketchbook pages">
          {sketchbook.sketches.map((s, i) => (
            <figure key={s.src} className="strip-page" style={{ margin: 0 }}>
              <Frame src={s.src} alt={s.alt} ratio={s.ratio} fit="contain" />
              <figcaption>
                <span>{s.title}</span>
                <span>p. {String(i + 1).padStart(2, '0')}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </Shell>
  );
}
