import fs from 'node:fs';
import path from 'node:path';

// Renders an image from /public if it exists at build time, otherwise a labelled
// placeholder with the same aspect ratio. Drop the real file in /public and rebuild.
export default function Frame({
  src,
  alt,
  ratio = '16 / 10',
  className = '',
  fit = 'cover',
}: {
  src: string;
  alt: string;
  ratio?: string;
  className?: string;
  fit?: 'cover' | 'contain';
}) {
  const exists = fs.existsSync(path.join(process.cwd(), 'public', src));
  return (
    <div className={`frame ${className}`} style={{ aspectRatio: ratio }}>
      {exists ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading="lazy" style={{ objectFit: fit }} />
      ) : (
        <div className="frame-placeholder" role="img" aria-label={alt}>
          <span>{src}</span>
        </div>
      )}
    </div>
  );
}
