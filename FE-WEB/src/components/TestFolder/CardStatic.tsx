import React from 'react';
import CardStaticUI from 'src/UI/Components/TestComponents/CardStaticUI';

const CardStatic = (props: any) => {
  console.log('props', props);
  return (
    <div>
      <CardStaticUI
        imageSrc={props?.fields?.Image?.value?.src}
        imageAlt="A calm, minimal workspace with a plant and a laptop"
        title={props?.fields?.Title?.value}
        subtitle={props?.fields?.Description?.value}
        primaryLabel={props?.fields?.GetStartedLink.value}
        primaryHref="/get-started"
        secondaryLabel={props?.fields?.LearnMoreLink.value}
        secondaryHref="/learn-more"
      />
    </div>
  );
};

export default CardStatic;
