import { ArrowRight } from './Icons';

// Full-bleed gradient hero panel: big serif headline on the left, visual on the right,
// optional strip of three facts along the bottom (as on WeTransfer's album page).
export default function Hero({
  eyebrow,
  title,
  lede,
  cta,
  secondary,
  visual,
  facts,
  compact = false,
  titleClassName = '',
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  cta?: { href: string; label: string; external?: boolean };
  secondary?: { href: string; label: string; external?: boolean };
  visual?: React.ReactNode;
  facts?: string[];
  compact?: boolean;
  titleClassName?: string;
}) {
  const ext = (e?: boolean) => (e ? { target: '_blank', rel: 'noreferrer' } : {});
  return (
    <section className={`hero ${compact ? 'hero-compact' : ''}`}>
      <div className={`hero-grid ${visual ? '' : 'hero-grid-single'}`}>
        <div className="hero-copy">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className={`display ${titleClassName}`}>{title}</h1>
          {lede && <p className="lede">{lede}</p>}
          {(cta || secondary) && (
            <div className="hero-actions">
              {cta && (
                <a href={cta.href} className="btn" {...ext(cta.external)}>
                  {cta.label} <ArrowRight />
                </a>
              )}
              {secondary && (
                <a href={secondary.href} className="text-link" {...ext(secondary.external)}>
                  {secondary.label}
                </a>
              )}
            </div>
          )}
        </div>
        {visual && <div className="hero-visual">{visual}</div>}
      </div>
      {facts && (
        <ul className="hero-facts">
          {facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
