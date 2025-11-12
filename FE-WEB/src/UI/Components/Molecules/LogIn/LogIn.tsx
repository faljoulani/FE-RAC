import LoginWrapper from './LoginWrapper';
import LoginBackground from './LoginBackground';
import BluePanel from './BluePanne';
import InnerContent from './InnerContent';
import CardModernExample from './Container';
import LeftShowcase from './LeftShowcase';
import img from '../../../../assets/imgs/login_img.png';

export default function LoginPage() {
  return (
    <LoginWrapper className="relative overflow-x-clip">
      <LoginBackground />

      {/* Stacking context */}
      <div className="relative z-10 xl:h-[64rem]">
        {/* Blue panel behind, fixed to the left */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-full xl:w-[37.5rem] z-0">
          <BluePanel />
        </div>

        {/* Foreground content centered, overlays the panel */}
        <div className="relative z-10 flex items-center justify-center p-6 sm:p-10 h-full lg:mx-[8rem] lg:my-4">
          <InnerContent left={<LeftShowcase src={img} />} right={<CardModernExample />} />
        </div>
      </div>
    </LoginWrapper>
  );
}
