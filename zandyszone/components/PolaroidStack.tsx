import Frame from './Frame';

// Three tilted print-style frames, the front one straight-ish, like image2.png.
export default function PolaroidStack({
  images,
}: {
  images: { src: string; alt: string; ratio?: string }[];
}) {
  const [front, ...back] = images;
  return (
    <div className="polaroids">
      {back.slice(0, 2).map((img, i) => (
        <div key={img.src} className={`polaroid polaroid-back-${i + 1}`} aria-hidden="true">
          <Frame src={img.src} alt="" ratio={img.ratio ?? '16 / 10'} />
        </div>
      ))}
      {front && (
        <div className="polaroid polaroid-front">
          <Frame src={front.src} alt={front.alt} ratio={front.ratio ?? '16 / 10'} />
        </div>
      )}
    </div>
  );
}
