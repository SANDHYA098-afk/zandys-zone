// Simple stroke icons drawn for this site (24×24, currentColor).
type P = { size?: number };
const base = (size = 24) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
});

export const HomeIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="M4 11.5 12 5l8 6.5" /><path d="M6.5 10v9h11v-9" /><path d="M10.5 19v-4.5h3V19" /></svg>
);
export const WorkIcon = ({ size }: P) => (
  <svg {...base(size)}><rect x="3.5" y="7" width="17" height="12.5" rx="2.5" /><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" /><path d="M3.5 12.5h17" /></svg>
);
export const StackIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="m12 4 8.5 4.5L12 13 3.5 8.5Z" /><path d="m3.5 12.5 8.5 4.5 8.5-4.5" /><path d="m3.5 16.5 8.5 4.5 8.5-4.5" /></svg>
);
/** A star with a short shine line in each of the five gaps between its points. */
export const StarIcon = ({ size }: P) => (
  <svg {...base(size)}>
    <path d="M12 6.2l1.6 4.1 4.5.3-3.4 2.9 1.1 4.3-3.8-2.4-3.8 2.4 1.1-4.3-3.4-2.9 4.5-.3Z" />
    <path d="M16.9 5.8l1.3-1.8M20 15.2l2.1.7M12 21v2.2M4 15.2l-2.1.7M7.1 5.8 5.8 4" />
  </svg>
);
/** A paint palette (thumb hole, three dabs of paint) with a paintbrush standing in front of it. */
export const ArtIcon = ({ size }: P) => (
  <svg {...base(size)}>
    <defs>
      {/* the palette's lines stop short of the brush, so the brush sits in front */}
      <mask id="art-brush">
        <rect width="24" height="24" fill="#fff" />
        <path d="M19.8 22.6 17.6 10.4 17.2 8 16.2 1.8" stroke="#000" strokeWidth="4.6" strokeLinecap="round" />
      </mask>
    </defs>
    <g mask="url(#art-brush)">
      <path d="M10.6 20.6c-4.6 0-8.2-3.2-8.2-7.6S6.3 4.6 11 4.6c4.6 0 8.4 2.4 8.4 5.4 0 1.9-1.6 2.4-3 2.6-1.2.2-1.6 1.1-1 2.2.8 1.5.3 3.4-1.4 4.4-1.1.7-2 1.4-3.4 1.4Z" />
      <ellipse cx="8" cy="9.6" rx="2.3" ry="1.5" transform="rotate(-12 8 9.6)" />
      <g fill="currentColor" stroke="none">
        <ellipse cx="5.4" cy="13.6" rx="1.1" ry=".9" /><ellipse cx="7.6" cy="16.9" rx="1.1" ry=".9" /><ellipse cx="11.2" cy="17.4" rx="1.1" ry=".9" />
      </g>
    </g>
    <path d="M19.8 22.4 17.9 11.2" />
    <path d="M17.9 11.2h-1.5l-.4-2.4h2.2Z" strokeWidth="1.4" />
    <path d="M16.2 8.8c-.5-2.2-.3-4.5.3-6.8.8 2 1.2 4.3 1.2 6.8Z" fill="currentColor" />
  </svg>
);
export const CodeIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15" /></svg>
);
export const MusicIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="M9 18V5.5l11-2V16" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="17.5" cy="16" r="2.5" /></svg>
);
export const LanguageIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="M4 5.5h9M8.5 3.5v2M11 5.5c-.8 3.5-3.3 6.3-6.5 7.5M6.5 8.5c1 1.8 2.6 3.2 4.5 4" /><path d="m12.5 20.5 4-9.5 4 9.5M14 17h5" /></svg>
);
export const MailIcon = ({ size }: P) => (
  <svg {...base(size)}><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" /><path d="m4.5 7 7.5 6 7.5-6" /></svg>
);
export const GitHubIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.4a3 3 0 0 0-.8-2.3c2.8-.3 5.8-1.4 5.8-6.2a4.8 4.8 0 0 0-1.3-3.3 4.5 4.5 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C6.6 2.2 5.6 2.5 5.6 2.5a4.5 4.5 0 0 0-.1 3.3 4.8 4.8 0 0 0-1.3 3.3c0 4.8 3 5.9 5.8 6.2a3 3 0 0 0-.8 2.3V21" /></svg>
);
export const LinkedInIcon = ({ size }: P) => (
  <svg {...base(size)}><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8 10.5v6M8 7.5v.01M11.5 16.5v-6M11.5 13c0-1.5 1-2.5 2.5-2.5s2.5 1 2.5 2.5v3.5" /></svg>
);
export const InstagramIcon = ({ size }: P) => (
  <svg {...base(size)}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7v.01" /></svg>
);
export const MenuIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h10" /></svg>
);
export const CloseIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="M6 6l12 12" /><path d="M18 6 6 18" /></svg>
);
/** A ringed planet: the ring's far side breaks off behind the planet, its near side runs in front. */
export const SaturnIcon = ({ size }: P) => (
  <svg {...base(size)}>
    <g transform="rotate(-20 12 12)">
      <circle cx="12" cy="12" r="5.5" />
      <path d="M2 12A10 3.2 0 0 1 7.3 9.2M16.7 9.2A10 3.2 0 0 1 22 12A10 3.2 0 0 1 2 12" />
    </g>
  </svg>
);
export const DocIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="M7 3.5h7l4.5 4.5v11A1.5 1.5 0 0 1 17 20.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Z" /><path d="M13.5 3.5V8.5h5" /><path d="M8.5 12.5h7M8.5 16h5" /></svg>
);
export const GlobeIcon = ({ size }: P) => (
  <svg {...base(size)}><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17" /><path d="M12 3.5c2.4 2.4 3.5 5.3 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.3-3.5-8.5S9.6 5.9 12 3.5Z" /></svg>
);
export const ArrowRight =({ size = 18 }: P) => (
  <svg {...base(size)}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
);
export const ArrowUpRight = ({ size = 16 }: P) => (
  <svg {...base(size)}><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg>
);
