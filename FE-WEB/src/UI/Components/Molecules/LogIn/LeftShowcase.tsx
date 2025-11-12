'use client';

import Image from 'next/image';
type LeftShowcaseProps = {
  /** public path, e.g. /login-left.png */
  src?: string | any;
  alt?: string;
  className?: string;
};

export default function LeftShowcase({
  src = '', // put your file in public/ as login-left.png
  alt = 'Riyadh Airports showcase',
  className = '',
}: LeftShowcaseProps) {
  return (
    <div
      className={[
        'relative',
        'w-[32rem]', // ~256.508px
        'h-[32rem]', // ~512.76px
        // diamond clip
        // optional: a tiny overflow to avoid hairline gaps after transforms
        'overflow-hidden',
        className,
      ].join(' ')}
      aria-hidden="true"
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority
        className="object-cover"
        sizes="(max-width: 640px) 100vw, 16.03175rem"
      />
    </div>
  );
}
