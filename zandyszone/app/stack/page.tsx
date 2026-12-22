import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import Shell from '@/components/Shell';
import Hero from '@/components/Hero';
import { ArrowUpRight } from '@/components/Icons';
import { alsoUsed, certifications, skills } from '@/content/site';

export const metadata: Metadata = { title: 'Stack & Certifications' };

const hasIcon = (file?: string) => !!file && fs.existsSync(path.join(process.cwd(), 'public', 'icons', file));

export default function Stack() {
  return (
    <Shell active="stack">
      <Hero
        compact
        eyebrow="| Exploring and building with"
        title={<>The learning <span className="mark">stack.</span></>}
        lede="What I reach for day to day, what turned up in real projects, and the coursework behind it."
        cta={{ href: '#certifications', label: 'See certifications' }}
        facts={['Python & JavaScript', 'React · Next.js · FastAPI', 'AWS serverless · Groq · FAISS']}
      />

      <section className="section">
        <div className="wrap">
          {skills.map((g) => (
            <div key={g.group} className="skill-group">
              <h2 className="h3">{g.group}</h2>
              <ul className="skill-list">
                {g.items.map((s) => (
                  <li key={s.name} className="skill">
                    <span className="skill-icon">
                      {hasIcon(s.icon) ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={`/icons/${s.icon}`} alt="" />
                      ) : (
                        <span className="dot" />
                      )}
                    </span>
                    {s.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="skill-group">
            <h2 className="h3">Also used in projects</h2>
            <div className="chips">
              {alsoUsed.map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="certifications">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="label">| My Certificates</p>
              <h2 className="h2">Coursework & certifications</h2>
            </div>
          </div>
          <div className="grid-3">
            {certifications.map((c) => (
              <article key={c.name} className="card cert">
                <p className="issuer">{c.issuer}</p>
                <h3 className="h3">{c.name}</h3>
                {c.text && <p className="muted">{c.text}</p>}
                {c.href ? (
                  <a className="go" href={c.href} target="_blank" rel="noreferrer">
                    View certificate <ArrowUpRight />
                  </a>
                ) : (
                  <span className="pending">Certificate link coming soon</span>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}
