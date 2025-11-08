import { TextField } from '@sitecore-content-sdk/nextjs';
import React from 'react';

type Field<T = string> = { value: T };
type TermsOfUseProps = {
  fields: {
    Title: Field<TextField>;
    Content: Field<TextField>;
  };
};

const SurveyResultList: React.FC<TermsOfUseProps> = (props) => {
  console.log('props TermsOfUse', props);
  //   const title = props.fields?.Title?.value ?? '';
  //   const description = props.fields?.Content?.value ?? '';

  return <div>omar</div>;
};

export default SurveyResultList;
