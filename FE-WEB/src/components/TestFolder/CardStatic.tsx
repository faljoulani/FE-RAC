import React from 'react';
import CardStaticUI from 'src/UI/Components/TestComponents/CardStaticUI';

type Field<T = string> = { value: T };

type ImageValue = {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
};

type CardStaticProps = {
  fields: {
    Image: Field<ImageValue>;
    Title: Field<string>;
    Description: Field<string>;
    GetStartedLink: Field<string>; // label text
    LearnMoreLink: Field<string>; // label text
  };
};

const CardStatic: React.FC<CardStaticProps> = ({ fields }) => {
  const imageSrc = fields?.Image?.value?.src ?? '';
  const imageAlt =
    fields?.Image?.value?.alt ?? 'A calm, minimal workspace with a plant and a laptop';
  const title = fields?.Title?.value ?? '';
  const subtitle = fields?.Description?.value ?? '';
  const primaryLabel = fields?.GetStartedLink?.value ?? 'Get Started';
  const secondaryLabel = fields?.LearnMoreLink?.value ?? 'Learn More';

  return (
    <div>
      <CardStaticUI
        imageSrc={imageSrc}
        imageAlt={imageAlt}
        title={title}
        subtitle={subtitle}
        primaryLabel={primaryLabel}
        primaryHref="/get-started"
        secondaryLabel={secondaryLabel}
        secondaryHref="/learn-more"
      />
    </div>
  );
};

export default CardStatic;
