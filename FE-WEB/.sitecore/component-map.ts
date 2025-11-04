// Below are built-in components that are available in the app, it's recommended to keep them as is
import { BYOCWrapper, NextjsContentSdkComponent, FEaaSWrapper } from '@sitecore-content-sdk/nextjs';
import { Form } from '@sitecore-content-sdk/nextjs';
// end of built-in components

// Components imported from the app itself
import * as TermsOfUse from 'src/components/TestFolder/TermsOfUse';
import * as SurveyResultList from 'src/components/TestFolder/SurveyResultList';
import * as PrivacyPolicy from 'src/components/TestFolder/PrivacyPolicy';
import * as CardStatic from 'src/components/TestFolder/CardStatic';


// Components must be registered within the map to match the string key with component name in Sitecore
export const componentMap = new Map<string, NextjsContentSdkComponent>([
  ['BYOCWrapper', BYOCWrapper],
  ['FEaaSWrapper', FEaaSWrapper],
  ['Form', Form],
  ['TermsOfUse', TermsOfUse],
  ['SurveyResultList', SurveyResultList],
  ['PrivacyPolicy', PrivacyPolicy],
  ['CardStatic', CardStatic],
]);

export default componentMap;
