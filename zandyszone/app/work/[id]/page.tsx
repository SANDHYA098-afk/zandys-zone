import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Shell from '@/components/Shell';
import Hero from '@/components/Hero';
import Frame from '@/components/Frame';
import { ArrowRight } from '@/components/Icons';
import { projects } from '@/content/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  return { title: p?.title ?? 'Project', description: p?.blurb };
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const index = projects.findIndex((x) => x.id === id);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <Shell active="work">
      <Hero
        compact
        eyebrow={p.kind}
        title={p.title}
        lede={p.blurb}
        cta={{ href: p.live, label: 'Open live site', external: true }}
        secondary={p.repo ? { href: p.repo, label: 'View source', external: true } : { href: '/work/', label: 'All projects' }}
        visual={
          <div className="polaroid polaroid-front">
            <Frame src={p.image} alt={`${p.title} screenshot`} ratio="1917 / 900" />
          </div>
        }
      />

      <section className="section">
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div>
            <p className="crumb"><a href="/work/">Work</a> / <span>{p.title}</span></p>
            <h2 className="h2">What it does</h2>
          </div>
          <div>
            <p className="prose">{p.detail}</p>
            <p className="label" style={{ marginTop: 40 }}>Built with</p>
            <div className="chips">
              {p.tech.map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap band">
          <div>
            <p className="label">Next project</p>
            <h2 className="h2">{next.title}</h2>
            <p className="muted" style={{ marginTop: 10 }}>{next.kind}</p>
          </div>
          <a className="btn" href={`/work/${next.id}/`}>Keep going <ArrowRight /></a>
        </div>
      </section>
    </Shell>
  );
}
