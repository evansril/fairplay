import Image from "next/image";

type Props = {
  src?: string;
  alt: string;
  /** Shown in the empty slot so the team knows which photo belongs here. */
  needed: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

// Renders a real photo when `src` is set, otherwise a labelled slot.
export default function Photo({ src, alt, needed, sizes = "100vw", priority, className = "" }: Props) {
  return (
    <div className={`photo ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
      ) : (
        <div className="photo-empty" role="img" aria-label={alt}>
          <span>Photo needed: {needed}</span>
        </div>
      )}
    </div>
  );
}
