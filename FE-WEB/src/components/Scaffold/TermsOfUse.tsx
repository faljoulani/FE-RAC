import { TextField } from '@sitecore-content-sdk/nextjs';
import React from 'react';
import TermsOfUseHeader from 'src/UI/Components/TestComponents/Terms';

type Field<T = string> = { value: T };
type TermsOfUseProps = {
  fields: {
    Title: Field<TextField>;
    Content: Field<TextField>;
  };
};

const TermsOfUse: React.FC<TermsOfUseProps> = (props) => {
  console.log('props TermsOfUse', props);
  const title = props.fields?.Title?.value ?? '';
  const description = props.fields?.Content?.value ?? '';

  return (
    <div>
      <TermsOfUseHeader title={title} description={description} />
    </div>
  );
};

export default TermsOfUse;
