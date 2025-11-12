import Image from 'next/image';

type Props = {
  src: string;
  alt?: string;
  className?: string;
};

export default function LeftTallClip({ src, alt = '', className = '' }: Props) {
  return (
    <div
      className={[
        'relative isolate overflow-hidden',
        // mobile/tablet: keep a tall proportion; desktop: exact Figma size
        'w-[12rem] sm:w-[14rem] aspect-[1/2]',
        'xl:w-[16.03175rem] xl:h-[32.0475rem] xl:aspect-auto',
        'xl:flex-shrink-0',
        // the clipped silhouette (adjust percentages if you need pixel-perfect)
        '[clip-path:polygon(0_18%,62%_0,100%_0,100%_82%,38%_100%,0_100%)]',
        'rounded-md shadow-sm', // subtle niceness; remove if not desired
        className,
      ].join(' ')}
      aria-hidden={alt ? undefined : true}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority
        className="object-cover"
        sizes="(min-width: 1280px) 16.03175rem, (min-width: 640px) 14rem, 12rem"
      />
    </div>
  );
}
