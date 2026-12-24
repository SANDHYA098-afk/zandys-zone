import type { Metadata } from 'next';
import { Jersey_15, Montserrat } from 'next/font/google';
import { identity } from '@/content/site';
import './globals.css';

// Headings: a chunky pixel face (one weight). Everything else: a round geometric sans.
const pixel = Jersey_15({ subsets: ['latin'], weight: '400', variable: '--font-pixel' });
const sans = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' });

export const metadata: Metadata = {
  title: { default: identity.brand, template: `%s · ${identity.brand}` },
  description: `${identity.name} (${identity.nickname}): ${identity.role}. ${identity.philosophy}`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${pixel.variable} ${sans.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
