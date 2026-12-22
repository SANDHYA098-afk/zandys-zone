import { identity } from '@/content/site';
import Rail, { type Section } from './Rail';
import { InlineScript } from './InlineScript';
import { socialLinks } from './socialLinks';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

export type { Section };

const FOOTER_ICON: Record<string, React.ReactElement> = {
  github: <GitHubIcon size={20} />,
  linkedin: <LinkedInIcon size={20} />,
  mail: <MailIcon size={20} />,
};

const github = socialLinks.find((l) => l.id === 'github')?.href;

// Page chrome: floating rail, top-right pill, footer with social links.
// Runs before the first paint on the About page: marks the intro as playing, so
// CSS hides the letters (and the menu) until TypeIntro types them in. Plays on
// every visit. Without JavaScript this never runs and the full greeting shows.
const introScript = `document.documentElement.dataset.intro='play'`;

export default function Shell({ active, intro = false, children }: { active?: Section; intro?: boolean; children: React.ReactNode }) {
  return (
    <>
      {intro && <InlineScript html={introScript} />}
      <a href="#main" className="skip">Skip to content</a>

      <Rail active={active} />

      <div className="top-pill">
        {github && (
          <a href={github} className="pill-ghost" target="_blank" rel="noreferrer">GitHub</a>
        )}
        <a href="/contact/" className="pill-solid">Say hi</a>
      </div>

      <main id="main" className="main">
        {children}
        <footer className="footer">
          <div className="footer-inner">
            <div>
              <p className="footer-brand">{identity.brand}</p>
              <p>{identity.closingLine}</p>
            </div>
            <ul className="footer-social" aria-label="Find me on">
              {socialLinks.map(({ id, label, href, external }) => (
                <li key={id}>
                  <a href={href} aria-label={label} title={label} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                    {FOOTER_ICON[id]}
                  </a>
                </li>
              ))}
            </ul>
            <p className="footer-small">© 2026 {identity.name}</p>
          </div>
        </footer>
      </main>
    </>
  );
}
