import Shell from '@/components/Shell';
import GirlMascot from '@/components/GirlMascot';
import SweepMark from '@/components/SweepMark';
import Frame from '@/components/Frame';
import TypeIntro from '@/components/TypeIntro';
import PhotoStack from '@/components/PhotoStack';
import { about, aboutOutro, academics, beyond } from '@/content/site';

// About page (home). Order: typed intro + mascot → about me → academics → beyond → hook.
export default function Home() {
  return (
    <Shell active="about" intro>
      {/* 1. Intro screen: typed greeting, then the menu pops in */}
      <section className="intro">
        <TypeIntro
          parts={[
            { text: about.greeting },
            { text: '', br: true },
            { text: about.introPrefix },
            { text: about.introName, name: true },
            { text: about.introSuffix },
          ]}
        />
        {/* Main mascot: waves once the greeting is typed, then watches the pointer */}
        <div className="intro-mascot">
          <GirlMascot />
        </div>
      </section>

      {/* 2. About me */}
      <section className="section about-me">
        <div className="wrap">
          <p className="about-text">{about.intro}</p>
        </div>
      </section>

      {/* 3. Academics */}
      <section className="section">
        <div className="wrap">
          <h2 className="subhead">Academics</h2>
          <div className="academics-grid">
            <PhotoStack label="Academics photos">
              {academics.photos.map((p) => (
                <Frame key={p.src} src={p.src} alt={p.alt} ratio="4 / 3" />
              ))}
            </PhotoStack>
            <div>
              <p className="academics-degree">{academics.degree}</p>
              <dl className="facts-list">
                <div><dt>Year</dt><dd>{academics.year}</dd></div>
                <div><dt>College</dt><dd>{academics.college}</dd></div>
                <div><dt>CGPA</dt><dd>{academics.cgpa} <span className="muted">({academics.cgpaNote})</span></dd></div>
              </dl>
            </div>
          </div>

          <h3 className="mini-head">What I learned &amp; did</h3>
          <ul className="grid-2 learned">
            {academics.highlights.map((h) => (
              <li key={h.title} className="card">
                <h4 className="h3">{h.title}</h4>
                <p className="muted">{h.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Beyond academics */}
      <section className="section">
        <div className="wrap">
          <h2 className="subhead">Beyond academics</h2>
          <ul className="grid-2">
            {beyond.items.map((b) => (
              <li key={b.title} className="card beyond-card">
                <p className="label">{b.tag}</p>
                <h3 className="beyond-title">{b.title}</h3>
                <p className="muted">{b.text}</p>
                {b.highlights.length > 0 && (
                  <div className="chips">
                    {b.highlights.map((h, i) => (
                      <span key={h} className={`chip ${i === 0 ? 'chip-tint' : ''}`}>{h}</span>
                    ))}
                  </div>
                )}
                {b.link && <a className="text-link" href={b.link.href}>{b.link.label}</a>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Closing line + hook to the other pages */}
      <section className="section about-outro">
        <div className="wrap">
          <p className="outro-line"><SweepMark>{aboutOutro.line}</SweepMark></p>
          <p className="outro-hook">
            The rest lives on the other pages: the <a href="/work/">projects I&apos;ve built and the places I&apos;ve worked</a>,
            the <a href="/stack/">tools and certifications</a> behind them, the <a href="/achievements/">wins along the way</a>,
            and, if you&apos;re curious, <a href="/sketchbook/">my sketchbook</a>.
          </p>
        </div>
      </section>
    </Shell>
  );
}
