// Below are built-in components that are available in the app, it's recommended to keep them as is
import { BYOCWrapper, NextjsContentSdkComponent, FEaaSWrapper } from '@sitecore-content-sdk/nextjs';
import { Form } from '@sitecore-content-sdk/nextjs';
// end of built-in components

// Components imported from the app itself
import * as RichText from 'src/components/RichText';
import * as CompanySection from 'src/components/Variants/CompanySection';
import * as SurveyResultList from 'src/components/TestFolder/SurveyResultList';

import * as CardStatic from 'src/components/TestFolder/CardStatic';
import * as TermsOfUse from 'src/components/Scaffold/TermsOfUse';
import * as Survey from 'src/components/Scaffold/Survey';
import * as PromotionsInSpecificCategory from 'src/components/Scaffold/PromotionsInSpecificCategory';
import * as Promotions from 'src/components/Scaffold/Promotions';
import * as PromotionCategories from 'src/components/Scaffold/PromotionCategories';
import * as PrivacyPolicy from 'src/components/Scaffold/PrivacyPolicy';
import * as NEWS from 'src/components/Scaffold/NEWS';
import * as EmployeeSpotlight from 'src/components/Scaffold/EmployeeSpotlight';
import * as CompanyIntroduction from 'src/components/Scaffold/CompanyIntroduction';
import * as Announcements from 'src/components/Scaffold/Announcements';

// Components must be registered within the map to match the string key with component name in Sitecore
export const componentMap = new Map<string, NextjsContentSdkComponent>([
  ['BYOCWrapper', BYOCWrapper],
  ['FEaaSWrapper', FEaaSWrapper],
  ['Form', Form],
  ['RichText', RichText],
  ['CompanySection', CompanySection],
  ['TermsOfUse', TermsOfUse],
  ['SurveyResultList', SurveyResultList],
  ['PrivacyPolicy', PrivacyPolicy],
  ['CardStatic', CardStatic],
  ['TermsOfUse', TermsOfUse],
  ['Survey', Survey],
  ['PromotionsInSpecificCategory', PromotionsInSpecificCategory],
  ['Promotions', Promotions],
  ['PromotionCategories', PromotionCategories],
  ['PrivacyPolicy', PrivacyPolicy],
  ['NEWS', NEWS],
  ['EmployeeSpotlight', EmployeeSpotlight],
  ['CompanyIntroduction', CompanyIntroduction],
  ['Announcements', Announcements],
]);

export default componentMap;

