import Image from 'next/image';
import bg from '../../../../assets/imgs/g12.png';
/**
 * LoginBackground
 * - Decorative pattern behind all content
 * - Figma size at xl+: width 120rem, height 41.35188rem, opacity 0.4
 * - On smaller screens, stretches to container width and keeps top aligned
 */
export default function LoginBackground() {
  return (
    <div
      className={[
        'pointer-events-none',
        'absolute inset-x-0 top-0 z-0', // behind content
        'h-[32vh] sm:h-[38vh] xl:h-[41.35188rem]', // responsive height
        'w-full', // allow full width on small screens
      ].join(' ')}
      aria-hidden="true"
    >
      <div className="relative mx-auto w-full max-w-[120rem] h-full">
        <Image
          src={bg} // <-- update path if needed
          alt=""
          fill
          priority
          className="object-contain object-top opacity-40"
          sizes="(min-width: 1280px) 120rem, 100vw"
        />
      </div>
    </div>
  );
}
