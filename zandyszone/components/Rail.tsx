'use client';

import { useEffect, useState } from 'react';
import { socialLinks } from './socialLinks';
import {
  ArtIcon, CloseIcon, LinkedInIcon, MailIcon, MenuIcon, SaturnIcon, StackIcon, StarIcon, WorkIcon,
} from './Icons';

export type Section = 'about' | 'work' | 'stack' | 'achievements' | 'sketchbook' | 'contact';

/** About: the mascot's head (pixel art, from mascots/girl/make_girl.py) instead of a line icon. */
const MascotHead = ({ size = 24 }: { size?: number }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img className="rail-avatar" src="/mascot/girl/girl-head.png" alt="" width={size} height={size} />
);

const NAV: { id: Section; href: string; label: string; Icon: (p: { size?: number }) => React.ReactElement }[] = [
  { id: 'about', href: '/', label: 'Me', Icon: MascotHead },
  { id: 'work', href: '/work/', label: 'Work', Icon: WorkIcon },
  { id: 'stack', href: '/stack/', label: 'Stack', Icon: StackIcon },
  { id: 'achievements', href: '/achievements/', label: 'Achievos', Icon: StarIcon },
  { id: 'sketchbook', href: '/sketchbook/', label: 'Sketches', Icon: ArtIcon },
  { id: 'contact', href: '/contact/', label: 'My Zones', Icon: SaturnIcon },
];

const RAIL_SOCIAL = ['mail', 'linkedin'];

const SOCIAL_ICON: Record<string, (p: { size?: number }) => React.ReactElement> = {
  linkedin: LinkedInIcon,
  mail: MailIcon,
};

// Floating side rail.
// - Tablet/desktop: always visible, icons with labels.
// - Mobile: only the menu button shows; tapping it slides the rail in from the
//   left with icons only (labels stay available to screen readers).
// Links are plain <a> on purpose: every click is a full page load (multi-page site).
export default function Rail({ active }: { active?: Section }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
      </button>
      <div className="nav-backdrop" data-open={open} onClick={() => setOpen(false)} aria-hidden="true" />

      <nav id="site-nav" className="rail" data-open={open} aria-label="Main">
        <ul className="rail-nav">
          {NAV.map(({ id, href, label, Icon }) => (
            <li key={id}>
              <a href={href} className="rail-item" aria-current={active === id ? 'page' : undefined} title={label}>
                <Icon size={24} />
                <span className="rail-label">{label}</span>
              </a>
            </li>
          ))}
        </ul>
        <ul className="rail-bottom">
          {/* GitHub lives in the top-right pill, so the rail keeps mail, then LinkedIn */}
          {RAIL_SOCIAL.map((sid) => socialLinks.find((l) => l.id === sid)).filter((l): l is NonNullable<typeof l> => !!l).map(({ id, label, href, external }) => {
            const Icon = SOCIAL_ICON[id];
            return (
              <li key={id}>
                <a
                  href={href}
                  className="rail-btn"
                  aria-label={label}
                  title={label}
                  aria-current={id === 'mail' && active === 'contact' ? 'page' : undefined}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <Icon size={20} />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
