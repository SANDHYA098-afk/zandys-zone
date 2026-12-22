import type { Metadata } from 'next';
import Shell from '@/components/Shell';
import Hero from '@/components/Hero';
import Frame from '@/components/Frame';
import PolaroidStack from '@/components/PolaroidStack';
import { ArrowRight } from '@/components/Icons';
import { experience, projects } from '@/content/site';

export const metadata: Metadata = { title: 'Work' };

export default function Work() {
  return (
    <Shell active="work">
      <Hero
        eyebrow="| The Projects"
        title={<>Things I&apos;ve <span className="mark">built.</span></>}
        lede="Four live projects across AI agents, retrieval and serverless cloud, plus two internships shipping production sites."
        cta={{ href: '#projects', label: 'Browse projects' }}
        secondary={{ href: '#experience', label: 'Jump to experience' }}
        visual={
          <PolaroidStack
            images={[
              { src: projects[2].image, alt: `${projects[2].title} screenshot`, ratio: '1917 / 911' },
              { src: projects[0].image, alt: '', ratio: '1917 / 892' },
              { src: projects[3].image, alt: '', ratio: '1917 / 910' },
            ]}
          />
        }
        facts={['All four deployed', `${experience.length} internships`, 'Next.js · FastAPI · AWS · Groq']}
      />

      <section className="section" id="projects">
        <div className="wrap">
          <div className="grid-2" style={{ rowGap: 72 }}>
            {projects.map((p, i) => (
              <a key={p.id} href={`/work/${p.id}/`} className="project-card">
                <Frame src={p.image} alt={`${p.title} screenshot`} ratio="1917 / 900" />
                <div>
                  <p className="kind">{String(i + 1).padStart(2, '0')} · {p.kind}</p>
                  <h3>{p.title}</h3>
                  <p className="muted" style={{ marginTop: 12, maxWidth: '52ch' }}>{p.blurb}</p>
                </div>
                <span className="go">Case study <ArrowRight size={16} /></span>
              </a>
            ))}
          </div>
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
          <div className="timeline">
            {experience.map((job) => (
              <article key={job.org} className="job">
                <div>
                  <p className="job-dates">{job.dates}</p>
                  <p className="muted">{job.org}</p>
                </div>
                <div>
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
          </div>
        </div>
      </section>
    </Shell>
  );
}
