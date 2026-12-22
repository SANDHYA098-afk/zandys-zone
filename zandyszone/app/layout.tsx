import type { Metadata } from 'next';
import { Barlow_Condensed, Inter } from 'next/font/google';
import { identity } from '@/content/site';
import './globals.css';

// Headings use TRT Lancelot (self-hosted from /public/fonts, see globals.css).
// Barlow Condensed is the stand-in until the Lancelot file is added.
const displayFallback = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-display-fallback' });
const sans = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: { default: identity.brand, template: `%s · ${identity.brand}` },
  description: `${identity.name} (${identity.nickname}): ${identity.role}. ${identity.philosophy}`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFallback.variable} ${sans.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
