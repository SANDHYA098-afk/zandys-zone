'use client';

// Runs a tiny script while the HTML is being parsed, before the first paint.
// Pattern from node_modules/next/dist/docs/app/guides/preventing-flash-before-hydration.md:
// executable on the server render, inert (text/plain) on the client, so React
// doesn't warn about rendering a <script>.
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
