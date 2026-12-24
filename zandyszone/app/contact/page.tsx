import type { Metadata } from 'next';
import Shell from '@/components/Shell';
import Hero from '@/components/Hero';
import { ArrowUpRight, CodeIcon, GitHubIcon, InstagramIcon, LanguageIcon, LinkedInIcon, MailIcon, MusicIcon } from '@/components/Icons';
import { socials } from '@/content/site';

export const metadata: Metadata = { title: 'My Zones' };

const icons: Record<string, React.ReactElement> = {
  LinkedIn: <LinkedInIcon />,
  GitHub: <GitHubIcon />,
  Instagram: <InstagramIcon />,
  Email: <MailIcon />,
  LeetCode: <CodeIcon />,
  Duolingo: <LanguageIcon />,
  Spotify: <MusicIcon />,
};

export default function Contact() {
  return (
    <Shell active="contact">
      <Hero
        compact
        eyebrow="| Connect"
        title={<>Find me <span className="mark">here.</span></>}
        lede="Open for collaborations, new missions, and opportunities."
      />

      <section className="section">
        <div className="wrap">
          <div className="contact-list">
            {socials.map((s) =>
              s.href ? (
              <a
                key={s.name}
                className="contact-row"
                href={s.href}
                {...(s.href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}
              >
                <span className="ic">{icons[s.name]}</span>
                <span>
                  <strong>{s.name}</strong>
                  <span className="muted">{s.text}</span>
                </span>
                <span className="arrow"><ArrowUpRight size={22} /></span>
              </a>
              ) : (
                <div key={s.name} className="contact-row is-pending">
                  <span className="ic">{icons[s.name]}</span>
                  <span>
                    <strong>{s.name}</strong>
                    <span className="muted">{s.text}</span>
                  </span>
                </div>
              ),
            )}
          </div>
          <p className="h3" style={{ marginTop: 72, fontFamily: 'var(--font-display)', fontWeight: 700 }}>
            Transmission complete.
          </p>
        </div>
      </section>
    </Shell>
  );
}
