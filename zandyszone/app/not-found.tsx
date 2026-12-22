import Shell from '@/components/Shell';
import Hero from '@/components/Hero';

export default function NotFound() {
  return (
    <Shell>
      <Hero
        eyebrow="404"
        title={<>This page broke. <span className="mark">Rebuilding.</span></>}
        lede="Nothing lives at this address. Head back and try another door."
        cta={{ href: '/', label: 'Back home' }}
      />
    </Shell>
  );
}
