/**
 * This Layout is needed for Starter Kit.
 */
import React, { JSX, useState } from 'react';
import Head from 'next/head';
import { Field, DesignLibrary, Page, Placeholder } from '@sitecore-content-sdk/nextjs';
// import { Field, DesignLibrary, Page, Placeholder } from '@sitecore-content-sdk/nextjs';
import Scripts from 'src/Scripts';
// import RadioButton from './UI/Components/Atoms/RadioButton';
// import Checkbox from './UI/Components/Atoms/CheckBox';
// import IndicatorsPanel from './UI/Components/Atoms/IndicatorsPanel/IndicatorsPanel';
// import TabItem from './UI/Components/Atoms/TabItem/TabItem';

// ✅ Use Tabs from the Tabs folder (not TabItem)
// import Tabs, { Tab } from './UI/Components/Atoms/TabItem/Tabs';
// import Breadcrumb from './UI/Components/Atoms/Navigation/Breadcrumb';
// import LoginPage from './UI/Components/Molecules/LogIn/LogIn';
import DashBoard from './UI/Components/Organisms/DashBoard/DashBoard';
import Sidebar from './UI/Components/Atoms/Sidebar/Sidebar';

import HeaderExample from './UI/Components/Molecules/Header/Example';
import LoginPage from './UI/Components/Molecules/LogIn/LogIn';
// import GreetingComponent from './UI/Components/Organisms/DashBoard/GreetingComponent';
// import avatar from './assets/imgs/Avatar.png';
// import icon from './assets/imgs/clipboard-tick.svg';

// import QuickActions from './UI/Components/Organisms/DashBoard/QuickActions/QuickActions';
// import { QuickActionItem } from './UI/Components/Organisms/DashBoard/QuickActions/QuickActionItem';
// import { NewsSection } from './UI/Components/Organisms';
// import MyTask from './UI/Components/Organisms/DashBoard/MyTasks';

interface LayoutProps {
  page: Page;
}

interface RouteFields {
  [key: string]: unknown;
  Title?: Field;
}

/** Simple demo block for Tabs */
// function DemoTabsBlock() {
//   const tabItems: Tab[] = [
//     { key: 'home', label: 'Home' },
//     { key: 'profile', label: 'Profile', direction: 'row' },
//     { key: 'disabled', label: 'Disabled', disabled: true },
//     { key: 'settings', label: 'Settings' },
//   ];
//   const [index, setIndex] = React.useState(0);

//   return (
//     <div className="w-full max-w-5xl mt-6">
//       <h2 className="mb-3 text-text-primary font-medium">Tabs – Switcher Demo</h2>
//       <Tabs items={tabItems} value={index} onChange={setIndex} direction="row" activateOnFocus />
//       <div className="mt-2 text-xs text-text-secondary">
//         Try keyboard: <kbd>←</kbd>/<kbd>→</kbd>, <kbd>Home</kbd>, <kbd>End</kbd>. Hover/press/focus
//         match your tokenized styles. Disabled tab is skipped.
//       </div>
//     </div>
//   );
// }

const Layout = ({ page }: LayoutProps): JSX.Element => {
  const { layout, mode } = page;
  const { route } = layout.sitecore;
  const fields = route?.fields as RouteFields;
  const mainClassPageEditing = mode.isEditing ? 'editing-mode' : 'prod-mode';
  const importMapDynamic = () => import('.sitecore/import-map');

  // -----------------------------
  // ✅ Sidebar → content state
  // -----------------------------
  const [activeSidebarIndex, setActiveSidebarIndex] = useState(0);

  const sidebarTitles = ['Inbox', 'Starred', 'Send email', 'Drafts'];

  const sidebarContent: JSX.Element[] = [
    <p key="inbox">
      This is the <span className="font-semibold">Inbox</span> content area – plug your components
      here (e.g. <code>NewsSection</code>, <code>MyTask</code>, etc.).
    </p>,
    <p key="starred">
      This is the <span className="font-semibold">Starred</span> section – show starred items here.
    </p>,
    <p key="send-email">
      This is the <span className="font-semibold">Send email</span> area – e.g. a compose form.
    </p>,
    <p key="drafts">
      <LoginPage />
    </p>,
  ];

  // Local demo state (existing)
  // const [valA, setValA] = useState<boolean>(true);
  // const [pageNumbers, setPage] = React.useState(1);

  // const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();

  //   const form = e.currentTarget as HTMLFormElement & {
  //     id: { value: string };
  //     email: { value: string };
  //     q1: { value: string };
  //     q2: { value: string };
  //   };

  //   const q1Label =
  //     (form.querySelector('label[for="q1"]') as HTMLLabelElement)?.textContent?.trim() ||
  //     'Question 1';
  //   const q2Label =
  //     (form.querySelector('label[for="q2"]') as HTMLLabelElement)?.textContent?.trim() ||
  //     'Question 2';

  //   const payload = {
  //     surveyId: form.id.value,
  //     employeeEmail: form.email.value,
  //     surveyResult: [
  //       { id: 'q1', question: q1Label, answer: form.q1.value, type: 'text' },
  //       { id: 'q2', question: q2Label, answer: form.q2.value, type: 'textarea' },
  //     ],
  //   };

  //   try {
  //     const res = await fetch('/api/SitecoreInterAction/survey', {
  //       method: 'POST',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify(payload),
  //     });

  //     const ct = res.headers.get('content-type') || '';
  //     const isJSON = ct.includes('application/json');

  //     if (!res.ok) {
  //       const errPayload = isJSON ? await res.json().catch(() => ({})) : await res.text();
  //       throw new Error(
  //         `HTTP ${res.status} ${res.statusText} — ${
  //           isJSON ? JSON.stringify(errPayload) : String(errPayload).slice(0, 300)
  //         }`
  //       );
  //     }

  //     const result = isJSON
  //       ? await res.json()
  //       : { success: false, error: 'Non-JSON success response' };
  //     if (result?.success) {
  //       alert('Survey saved successfully!');
  //     } else {
  //       alert('Failed to save survey: ' + JSON.stringify(result?.error ?? result));
  //     }
  //   } catch (err: any) {
  //     alert('Failed to save survey: ' + (err?.message || err || 'Unknown error'));
  //   }
  // };

  return (
    <>
      <Scripts />
      <Head>
        <title>{(fields?.Title?.value as string) || 'Page'}</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className={mainClassPageEditing}>
        {mode.isDesignLibrary ? (
          <DesignLibrary loadImportMap={importMapDynamic} />
        ) : (
          <div className="flex min-h-screen bg-[#EEF1F4]">
            {/* LEFT: Sidebar */}
            <Sidebar activeIndex={activeSidebarIndex} onChange={setActiveSidebarIndex} />

            {/* RIGHT: All main content */}
            <div className="flex-1 flex flex-col">
              {/* Top header */}
              <HeaderExample />

              {/* Main content driven by sidebar selection */}
              <div className="flex-1 md:p-8 p-2">
                <h1 className="mb-4 text-2xl font-bold text-[#164772]">
                  {sidebarTitles[activeSidebarIndex] || 'Section'}
                </h1>

                <div className="text-sm text-[#303231] leading-relaxed">
                  {sidebarContent[activeSidebarIndex]}
                </div>

                <DashBoard />

                <div id="content">
                  {route && <Placeholder name="headless-main" rendering={route} />}
                </div>
                {/* 👉 Example: if you want Inbox to show real components */}
                {/* {activeSidebarIndex === 0 && (
                  <>
                    <NewsSection onViewAll={() => alert('View All clicked')} />
                    <MyTask />
                  </>
                )} */}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Layout;
