/**
 * This Layout is needed for Starter Kit.
 */
import React, { JSX, useState } from 'react';
import Head from 'next/head';
import { Field, DesignLibrary, Page, Placeholder } from '@sitecore-content-sdk/nextjs';
import Scripts from 'src/Scripts';
// import { CardStaticMUI } from './UI/Components/TestComponents/CardStaticMUI';
import RadioButton from './UI/Components/Atoms/RadioButton';
import Checkbox from './UI/Components/Atoms/CheckBox';
// import { StatusDot } from './UI/Components/Atoms/StatusDot';
// import { ArcBadge } from './UI/Components/Atoms/Badge';
// import { ActionBadge } from './UI/Components/Atoms/ActionBadge';
// import { InfoChip } from './UI/Components/Atoms/InfoChip';
// import { ButtonInfoChip } from './UI/Components/Atoms/ButtonInfoChip';
// import Pagination from './UI/Components/Atoms/Pagination';
import IndicatorsPanel from './UI/Components/Atoms/IndicatorsPanel/IndicatorsPanel';
import TabItem from './UI/Components/Atoms/TabItem/TabItem';

// ✅ Use Tabs from the Tabs folder (not TabItem)
import Tabs, { Tab } from './UI/Components/Atoms/TabItem/Tabs';
// import SearchResults from './UI/Components/TestComponents/SearchResults';
// import ContentItem from './UI/Components/Atoms/ContentItem';
// import ContentTabsList from './UI/Components/Atoms/ContentTabsList';
import Breadcrumb from './UI/Components/Atoms/Navigation/Breadcrumb';
// import HeroCanvas from './UI/Components/Organisms/HeroCanvas';
import LoginPage from './UI/Components/Molecules/LogIn/LogIn';
import DashBoard from './UI/Components/Organisms/DashBoard/DashBoard';
import Sidebar from './UI/Components/Atoms/Sidebar/Sidebar';

import HeaderExample from './UI/Components/Molecules/Header/Example';
import GreetingComponent from './UI/Components/Organisms/DashBoard/GreetingComponent';
import avatar from './assets/imgs/Avatar.png';
import icon from './assets/imgs/clipboard-tick.svg';

import QuickActions from './UI/Components/Organisms/DashBoard/QuickActions/QuickActions';
import { QuickActionItem } from './UI/Components/Organisms/DashBoard/QuickActions/QuickActionItem';
import { NewsSection } from './UI/Components/Organisms';
import MyTask from './UI/Components/Organisms/DashBoard/MyTasks';
interface LayoutProps {
  page: Page;
}

interface RouteFields {
  [key: string]: unknown;
  Title?: Field;
}

/** Simple demo block for Tabs */
function DemoTabsBlock() {
  const tabItems: Tab[] = [
    { key: 'home', label: 'Home' },
    { key: 'profile', label: 'Profile', direction: 'row' },
    { key: 'disabled', label: 'Disabled', disabled: true },
    { key: 'settings', label: 'Settings' },
  ];
  const [index, setIndex] = React.useState(0);

  return (
    <div className="w-full max-w-5xl mt-6">
      <h2 className="mb-3 text-text-primary font-medium">Tabs – Switcher Demo</h2>
      <Tabs items={tabItems} value={index} onChange={setIndex} direction="row" activateOnFocus />
      <div className="mt-2 text-xs text-text-secondary">
        Try keyboard: <kbd>←</kbd>/<kbd>→</kbd>, <kbd>Home</kbd>, <kbd>End</kbd>. Hover/press/focus
        match your tokenized styles. Disabled tab is skipped.
      </div>
    </div>
  );
}

const Layout = ({ page }: LayoutProps): JSX.Element => {
  const { layout, mode } = page;
  const { route } = layout.sitecore;
  const fields = route?.fields as RouteFields;
  const mainClassPageEditing = mode.isEditing ? 'editing-mode' : 'prod-mode';
  const importMapDynamic = () => import('.sitecore/import-map');

  // Local demo state
  // const [val, setVal] = useState<string>('b'); // for the “selected tiles”
  const [valA, setValA] = useState<boolean>(true); // for the “selected tiles”
  // const [group, setGroup] = useState<{ a: boolean; b: boolean }>({ a: false, b: true });
  const [pageNumbers, setPage] = React.useState(1);
  // const total = 10;

  // ✅ handleSubmit wired to a demo survey card below
  // ✅ handleSubmit fixed: reads `id`, uses expected camelCase keys
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget as HTMLFormElement & {
      id: { value: string }; // <— read the ID field
      email: { value: string };
      q1: { value: string };
      q2: { value: string };
    };

    // Read visible labels so questions always match the UI
    const q1Label =
      (form.querySelector('label[for="q1"]') as HTMLLabelElement)?.textContent?.trim() ||
      'Question 1';
    const q2Label =
      (form.querySelector('label[for="q2"]') as HTMLLabelElement)?.textContent?.trim() ||
      'Question 2';

    // ✅ Build payload with the keys your API accepts
    const payload = {
      surveyId: form.id.value, // or use `name` if you rename the input
      employeeEmail: form.email.value, // API accepts `employeeEmail` or `email`
      surveyResult: [
        { id: 'q1', question: q1Label, answer: form.q1.value, type: 'text' },
        { id: 'q2', question: q2Label, answer: form.q2.value, type: 'textarea' },
      ],
    };

    try {
      const res = await fetch('/api/SitecoreInterAction/survey', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const ct = res.headers.get('content-type') || '';
      const isJSON = ct.includes('application/json');

      if (!res.ok) {
        const errPayload = isJSON ? await res.json().catch(() => ({})) : await res.text();
        throw new Error(
          `HTTP ${res.status} ${res.statusText} — ${
            isJSON ? JSON.stringify(errPayload) : String(errPayload).slice(0, 300)
          }`
        );
      }

      const result = isJSON
        ? await res.json()
        : { success: false, error: 'Non-JSON success response' };
      if (result?.success) {
        alert('Survey saved successfully!');
      } else {
        alert('Failed to save survey: ' + JSON.stringify(result?.error ?? result));
      }
    } catch (err: any) {
      alert('Failed to save survey: ' + (err?.message || err || 'Unknown error'));
    }
  };
  // const PATH = '{8CCB4C44-A8DF-43D4-A187-DA71E7C4CE18}';
  // const TEMPLATE = '{95AFD377-3FE8-45C1-8389-360CB72B3769}';
  return (
    <>
      <Scripts />
      {/* <SitecoreStyles layoutData={layout} /> */}
      <Head>
        <title>{(fields?.Title?.value as string) || 'Page'}</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* root placeholder for the app, which we add components to using route data */}
      <div className={mainClassPageEditing}>
        {mode.isDesignLibrary ? (
          <DesignLibrary loadImportMap={importMapDynamic} />
        ) : (
          <div className="flex min-h-screen bg-[#EEF1F4]">
            {/* LEFT: Sidebar */}
            <Sidebar />

            {/* RIGHT: All main content */}
            <div className="flex-1 flex flex-col">
              {/* Top header */}
              <HeaderExample />

              {/* Login + dashboard */}
              {/* <LoginPage />
              <DashBoard /> */}

              {/* Inner content section */}
              {/* <div className="p-8 bg-gray-100 flex-1">
                <NewsSection onViewAll={() => alert('View All clicked')} />
                <MyTask />
              </div> */}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Layout;
