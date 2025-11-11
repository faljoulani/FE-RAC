import Image from 'next/image';
import vector from '../../../assets/imgs/g12.png';
import clip from '../../../assets/imgs/Group.svg';

export default function LoginPage() {
  return (
    <div className="relative w-[90rem] h-[64rem] bg-white overflow-hidden">
      {/* PNG background (UNDER) */}
      <Image
        src={vector}
        alt=""
        priority
        width={1440}
        height={662}
        className="
          absolute inset-x-0 top-0
          w-[90rem] h-[41.35188rem]
          shrink-0 opacity-40
          object-contain pointer-events-none
          z-0
        "
      />

      {/* SVG (ON TOP, fully opaque) */}
      <div
        className="
    relative w-[30rem] h-[64rem] z-20"
      >
        <Image
          src={clip}
          alt=""
          priority
          width={480} /* 30rem = 480px */
          height={1024} /* 64rem = 1024px */
          className="object-fill"
        />
      </div>
    </div>
  );
}
