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
export const AboutIcon = ({ size }: P) => (
  <svg {...base(size)}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="10" r="3" /><path d="M6.8 18.2c1.2-2 3-3 5.2-3s4 1 5.2 3" /></svg>
);
export const WorkIcon = ({ size }: P) => (
  <svg {...base(size)}><rect x="3.5" y="7" width="17" height="12.5" rx="2.5" /><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" /><path d="M3.5 12.5h17" /></svg>
);
export const StackIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="m12 4 8.5 4.5L12 13 3.5 8.5Z" /><path d="m3.5 12.5 8.5 4.5 8.5-4.5" /><path d="m3.5 16.5 8.5 4.5 8.5-4.5" /></svg>
);
export const TrophyIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="M8 4h8v5a4 4 0 0 1-8 0Z" /><path d="M8 6H5v1.5A3 3 0 0 0 8 10.5" /><path d="M16 6h3v1.5a3 3 0 0 1-3 3" /><path d="M12 13v4" /><path d="M8.5 20h7" /><path d="M10 17h4v3h-4z" /></svg>
);
export const PencilIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="M16.5 4.5a2.1 2.1 0 0 1 3 3L9 18l-4 1 1-4Z" /><path d="M3 21.5h3" strokeDasharray="1 2.5" /></svg>
);
export const ChatIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="M20.5 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.6A8 8 0 1 1 20.5 11.5Z" /><path d="M9 11.5h.01M12.5 11.5h.01M16 11.5h.01" /></svg>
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
export const ArrowRight =({ size = 18 }: P) => (
  <svg {...base(size)}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
);
export const ArrowUpRight = ({ size = 16 }: P) => (
  <svg {...base(size)}><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg>
);
