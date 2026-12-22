import type { Metadata } from 'next';
import Shell from '@/components/Shell';
import Hero from '@/components/Hero';
import Frame from '@/components/Frame';
import { achievements } from '@/content/site';

export const metadata: Metadata = { title: 'Achievements & Events' };

const ratios: Record<string, string> = {
  '/certf.png': '698 / 495',
  '/event_02.jpeg': '1599 / 899',
  '/event_1.jpeg': '1580 / 1256',
};

export default function Achievements() {
  const top = achievements[0];
  return (
    <Shell active="achievements">
      <Hero
        eyebrow="| Events"
        title={<>Participation and <span className="mark">achievements.</span></>}
        lede={top.text}
        cta={{ href: '#wins', label: 'See all three' }}
        visual={
          <div className="polaroids">
            <div className="polaroid polaroid-back-1" aria-hidden="true">
              <Frame src={achievements[1].image} alt="" ratio={ratios[achievements[1].image]} />
            </div>
            <div className="polaroid polaroid-front">
              <Frame src={top.image} alt={`${top.title} certificate`} ratio={ratios[top.image]} />
            </div>
          </div>
        }
        facts={["Top 100 of 2,600+ · HACKHAZARDS '26", 'First prize · English AdZap', 'Organiser · Web-a-thon25']}
      />

      <section className="section" id="wins">
        <div className="wrap">
          {achievements.map((a) => (
            <article key={a.title} className="win">
              <div className="win-media">
                <Frame src={a.image} alt={`${a.title}`} ratio={ratios[a.image] ?? '16 / 10'} />
              </div>
              <div>
                <span className="tag">{a.tag}</span>
                <h2 className="h2">{a.title}</h2>
                <p className="label" style={{ marginTop: 16 }}>{a.org}</p>
                <p className="prose">{a.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Shell>
  );
}
