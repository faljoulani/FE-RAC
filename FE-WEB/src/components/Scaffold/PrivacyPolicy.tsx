import { TextField } from '@sitecore-content-sdk/nextjs';
import React from 'react';
import PrivacyPolicyHeader from 'src/UI/Components/TestComponents/Privacy';

type Field<T = string> = { value: T };
type PrivacyPolicyProps = {
  fields: {
    Title: Field<TextField>;
    Content: Field<TextField>;
  };
};

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ fields }) => {
  const title = fields?.Title?.value ?? '';
  const description = fields?.Content?.value ?? '';

  return (
    <div>
      <PrivacyPolicyHeader title={title} description={description} />
    </div>
  );
};

export default PrivacyPolicy;
