import { socials } from '@/content/site';

const find = (name: string) => socials.find((s) => s.name === name)?.href ?? null;

// GitHub, LinkedIn and mail, shown in the nav rail and in the footer.
// Mail opens the email address once it is set in content/site.ts; until then it
// points to the Contact page.
export const socialLinks = [
  { id: 'github', label: 'GitHub', href: find('GitHub'), external: true },
  { id: 'linkedin', label: 'LinkedIn', href: find('LinkedIn'), external: true },
  {
    id: 'mail',
    label: find('Email') ? 'Email' : 'My Zones',
    href: find('Email') ? `mailto:${find('Email')!.replace(/^mailto:/, '')}` : '/contact/',
    external: false,
  },
].filter((l): l is { id: string; label: string; href: string; external: boolean } => !!l.href);
