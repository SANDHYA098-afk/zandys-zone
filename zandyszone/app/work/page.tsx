import type { Metadata } from 'next';
import Shell from '@/components/Shell';
import Frame from '@/components/Frame';
import WorkLoader from '@/components/WorkLoader';
import HeroDesk from '@/components/HeroDesk';
import Pipeline from '@/components/Pipeline';
import ScrollReveal from '@/components/ScrollReveal';
import { ArrowUpRight, DocIcon, GitHubIcon, GlobeIcon } from '@/components/Icons';
import { experience, projects } from '@/content/site';

export const metadata: Metadata = { title: 'Work' };

// Work page. Order: loading screen (mascot types at her laptop, which shows the
// projects, then reveals the page) → title → projects (slide in from alternating
// sides; each has its title, a short description, the tech stack, and links to the
// live site, the GitHub repo and the README) → internships (a road the mascot
// walks down as you scroll).

/** A project link, or a greyed-out "coming soon" placeholder when there's no URL yet. */
function ProjectLink({ href, label, icon }: { href: string | null; label: string; icon: React.ReactNode }) {
  if (!href)
    return (
      <span className="proj-link is-soon" title={`${label}: link coming soon`}>
        {icon} {label} <small>soon</small>
      </span>
    );
  return (
    <a className="proj-link" href={href} target="_blank" rel="noreferrer">
      {icon} {label} <ArrowUpRight size={14} />
    </a>
  );
}
export default function Work() {
  const works = projects.map(({ title, kind }) => ({ title, kind }));
  return (
    <Shell active="work" scene>
      <WorkLoader works={works} />
      <ScrollReveal />

      <section className="work-hero">
        <div className="work-hero-copy">
          <p className="eyebrow">| The Projects</p>
          <h1 className="display work-title">
            Things I&apos;ve <span className="mark">built.</span>
          </h1>
        </div>
        <HeroDesk />
      </section>

      <section className="section projects-section" id="projects">
        <div className="wrap">
          <ol className="proj-list">
            {projects.map((p, i) => (
              <li key={p.id} className="proj-row" data-reveal data-side={i % 2 ? 'right' : 'left'}>
                <a href={p.live} className="proj-media" target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                  <Frame src={p.image} alt="" ratio="1917 / 900" />
                </a>
                <div className="proj-copy">
                  <p className="kind">{String(i + 1).padStart(2, '0')} · {p.kind}</p>
                  <h2 className="proj-title">{p.title}</h2>
                  <p className="muted">{p.blurb}</p>
                  <div className="chips">
                    {p.tech.map((t) => <span key={t} className="chip">{t}</span>)}
                  </div>
                  <div className="proj-links">
                    <ProjectLink href={p.live} label="Live site" icon={<GlobeIcon size={18} />} />
                    <ProjectLink href={p.repo} label="GitHub" icon={<GitHubIcon size={18} />} />
                    <ProjectLink href={p.readme} label="README" icon={<DocIcon size={18} />} />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-alt" id="experience">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="label">| Experience</p>
              <h2 className="h2">Where I&apos;ve shipped</h2>
            </div>
          </div>
          <Pipeline>
            {experience.map((job, i) => (
              <article key={job.org} className="road-stop" data-side={i % 2 ? 'right' : 'left'}>
                <div className="road-card">
                  <p className="job-dates">{job.dates}</p>
                  <h3 className="h3">{job.role}, {job.org.replace(/ \(.*\)$/, '')}</h3>
                  <ul className="points">
                    {job.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                  {job.platforms && (
                    <div className="chips" style={{ marginBottom: 14 }}>
                      {job.platforms.map((pl) => <span key={pl} className="chip chip-tint">{pl}</span>)}
                    </div>
                  )}
                  <div className="chips">
                    {job.tech.map((t) => <span key={t} className="chip">{t}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </Pipeline>
        </div>
      </section>
    </Shell>
  );
}
