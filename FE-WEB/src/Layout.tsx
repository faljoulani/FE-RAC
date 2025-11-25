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
          <>
            <>
              <HeaderExample />
              <LoginPage />
              <DashBoard />
            </>
            <div className="p-8 bg-gray-100 min-h-screen">
              <NewsSection onViewAll={() => alert('View All clicked')} />

              <MyTask />
            </div>

            <>
              <Sidebar />
            </>

            <main>
              <div id="content">
                {route && <Placeholder name="headless-main" rendering={route} />}
              </div>
              <>
                <main>
                  {/* Default positioning */}

                  {/* Or custom positioning */}
                  {/* <HeroCanvas innerLeft="-18rem" innerTop="-6rem" /> */}
                </main>
                <Head>
                  <title>Sitecore Search Demo</title>
                </Head>

                {/* <main className="min-h-screen bg-gray-50 py-10">
                  <div className="mx-auto max-w-6xl px-4">
                    <header className="mb-6">
                      <ContentItem label="{LABEL}" className="" />

                      <h1 className="text-2xl font-semibold text-gray-900">Sitecore Search</h1>
                      <p className="mt-1 text-gray-600">
                        Results filtered by <code className="font-mono">{PATH}</code> and{' '}
                        <code className="font-mono">{TEMPLATE}</code>.
                      </p>
                    </header>
                    <header className="mb-6">
                      <ContentItem label="{LABEL}" className="" />

                      <div className="mt-4">
                        <ContentTabsList />
                      </div>

                      <h1 className="text-2xl font-semibold text-gray-900">Sitecore Search</h1>
                      <p className="mt-1 text-gray-600">
                        Results filtered by <code className="font-mono">{PATH}</code> and{' '}
                        <code className="font-mono">{TEMPLATE}</code>.
                      </p>
                    </header>
                    <SearchResults pathGuid={PATH} templateGuid={TEMPLATE} />
                  </div>
                </main> */}
              </>
              <div className="bg-[#EEF1F4] p-6">
                <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-6">
                  {Array.from({ length: 4 }).map((_, idx) => (
                    <GreetingComponent
                      key={idx}
                      avatarSrc={avatar.src} // example avatar
                      title={<>Good morning Ahmad 👋</>}
                      subtitle={
                        <>
                          Welcome Back, You have <span className="font-bold">24 tasks</span> waiting
                          for you today
                        </>
                      }
                    />
                  ))}
                </div>
              </div>
              <QuickActions headerLeft="Quick actions" headerActionLabel="View all">
                <QuickActionItem
                  label="New request"
                  icon={<img src={icon?.src} alt="" className="w-full h-full" />}
                />
                <QuickActionItem
                  label="Upload file"
                  icon={<img src={icon?.src} alt="" className="w-full h-full" />}
                />
                <QuickActionItem
                  label="Create task"
                  icon={<img src={icon?.src} alt="" className="w-full h-full" />}
                />
                <QuickActionItem
                  label="View reports"
                  icon={<img src={icon?.src} alt="" className="w-full h-full" />}
                />
              </QuickActions>
              {/* ===================== */}
              {/* Survey Card (demo)   */}
              {/* ===================== */}
              <section className="min-h-[1px] bg-gray-50 p-[2rem]">
                <div className="max-w-3xl mx-auto">
                  <div className="rounded-2xl shadow-sm border border-gray-200 bg-white p-6">
                    <h2 className="text-xl font-medium text-text-primary mb-1">Quick Survey</h2>
                    <p className="text-sm text-text-secondary mb-4">
                      Fill the form and hit submit. This posts to <code>/api/survey</code>.
                    </p>

                    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="block text-sm text-text-secondary mb-1">
                          ID
                        </label>
                        <input
                          id="id"
                          name="id"
                          type="number"
                          required
                          placeholder="Your Work"
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-[var(--Colors-Border-Action-Focus,#0B2741)] focus-visible:border-[var(--Colors-Border-Action-Focus,#0B2741)]"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="email" className="block text-sm text-text-secondary mb-1">
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="name@example.com"
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-[var(--Colors-Border-Action-Focus,#0B2741)] focus-visible:border-[var(--Colors-Border-Action-Focus,#0B2741)]"
                        />
                      </div>

                      {/* Question 1 */}
                      <div>
                        <label htmlFor="q1" className="block text-sm text-text-secondary mb-1">
                          Question 1 - How would you rate your overall experience?
                        </label>
                        <input
                          id="q1"
                          name="q1"
                          type="text"
                          required
                          placeholder="Your answer for Q1"
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-[var(--Colors-Border-Action-Focus,#0B2741)] focus-visible:border-[var(--Colors-Border-Action-Focus,#0B2741)]"
                        />
                      </div>

                      {/* Question 2 */}
                      <div>
                        <label htmlFor="q2" className="block text-sm text-text-secondary mb-1">
                          Question 2 - What is one thing we could do better?
                        </label>
                        <textarea
                          id="q2"
                          name="q2"
                          required
                          placeholder="Your answer for Q2"
                          rows={3}
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-[var(--Colors-Border-Action-Focus,#0B2741)] focus-visible:border-[var(--Colors-Border-Action-Focus,#0B2741)]"
                        />
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 rounded-lg border border-ocean-600 px-4 py-2 text-sm font-medium text-ocean-600 hover:border-[var(--Colors-Border-Action-Secondary-Hover,#164772)] hover:text-[var(--Colors-Border-Action-Secondary-Hover,#164772)] active:border-[var(--Colors-Border-Action-Press,#0B2741)] active:text-[var(--Colors-Border-Action-Press,#0B2741)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--Colors-Border-Action-Focus,#0B2741)]"
                        >
                          Submit survey
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </section>
              {/* ===================== */}
              {/* Existing demo content */}
              {/* ===================== */}
              <main className="min-h-screen bg-gray-50 p-[2rem]">
                {/* <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <StatusDot variant="error" />
                    <ArcBadge tone="error">XXX</ArcBadge>
                  </div>

                  <div className="flex items-center gap-2">
                    <StatusDot variant="warning" />
                    <ArcBadge tone="warning">XXX</ArcBadge>
                  </div>

                  <div className="flex items-center gap-2">
                    <StatusDot variant="info" />
                    <ArcBadge tone="info">XXX</ArcBadge>
                  </div>

                  <div className="flex items-center gap-2">
                    <StatusDot variant="success" />
                    <ArcBadge tone="success">XXX</ArcBadge>
                  </div>
                </div> */}
                {/* 
                <ActionBadge text="XXX" size="small" />
                <ActionBadge text="XXX" size="medium" />
                <ActionBadge text="XXX" size="large" /> */}

                <div className="grid grid-cols-2 gap-[1rem] max-w-[40rem]">
                  {/* Default */}
                  <RadioButton
                    label="{Radio label}"
                    name="r1"
                    value="a"
                    checked={false}
                    onChange={() => {}}
                  />

                  {/* Selected */}
                  <RadioButton
                    label="{Radio label}"
                    name="r2"
                    value="b"
                    checked
                    emphasizeSelected
                    onChange={() => {}}
                  />

                  {/* Hover */}
                  <RadioButton label="{Radio label}" name="r3" value="c" />

                  <RadioButton
                    label="{Radio label}"
                    name="r4"
                    value="d"
                    checked
                    emphasizeSelected
                  />

                  {/* Focused */}
                  <div className="p-[0.25rem]">
                    <RadioButton label="{Radio label}" name="r5" value="e" />
                  </div>

                  {/* Focused + Selected */}
                  <div className="p-[0.25rem]">
                    <RadioButton
                      label="{Radio label}"
                      name="r6"
                      value="f"
                      checked
                      emphasizeSelected
                    />
                  </div>

                  {/* Disabled */}
                  <RadioButton label="{Radio label}" name="r7" value="g" disabled />

                  {/* Disabled selected */}
                  <RadioButton
                    label="{Radio label}"
                    name="r8"
                    value="h"
                    checked
                    disabled
                    emphasizeSelected
                  />
                </div>

                {/* <div className="mt-[2rem]">
                  <h2 className="mb-[1rem] font-medium text-text-primary">Interactive group</h2>
                  <RadioButton
                    label="Left label"
                    name="choose"
                    value="a"
                    checked={val === 'a'}
                    onChange={setVal}
                    position="left"
                  />
                  <RadioButton
                    label="Right label"
                    name="choose"
                    value="b"
                    checked={val === 'b'}
                    onChange={setVal}
                    position="right"
                    emphasizeSelected
                    className="ml-[1rem]"
                  />
                </div> */}
              </main>
              {/* <ActionBadge text="XXX" size="small" variant="invert" />
              <ActionBadge text="XXX" size="medium" variant="invert" />
              <ActionBadge text="XXX" size="large" variant="invert" />
              <CardStaticMUI />
              <ActionBadge text="Default" />
              <ActionBadge text="Invert" variant="invert" />
              <ActionBadge text="Error" variant="error" />
              <ActionBadge text="Info" variant="info" />
              <ActionBadge text="Warn" variant="warning" /> */}
            </main>

            {/* <div className="space-y-3">
              <InfoChip label="(Chips label)" />
              <InfoChip label="(Chips label)" showArrow />
              <InfoChip label="(Chips label)" disabled />
              <main className="min-h-dvh p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <ButtonInfoChip
                    label="(Chips label)"
                    onClick={() => console.log('Chip clicked')}
                  />
                  <ButtonInfoChip
                    label="(No arrow)"
                    showArrow={false}
                    onClick={() => console.log('No arrow clicked')}
                  />
                  <ButtonInfoChip
                    label="(Disabled)"
                    disabled
                    onClick={() => console.log('Should not fire')}
                  />
                </div>
              </main>
            </div> */}

            <main className="min-h-screen bg-gray-50 p-[2rem]">
              <div className="grid grid-cols-2 gap-[1rem] max-w-[40rem]">
                {/* Default */}
                <Checkbox label="{Checkbox label}" name="c1" checked={false} onChange={() => {}} />

                {/* Selected */}
                <Checkbox
                  label="{Checkbox label}"
                  name="c2"
                  checked
                  emphasizeSelected
                  onChange={() => {}}
                />

                {/* Hover */}
                <Checkbox label="{Checkbox label}" name="c3" />

                {/* Selected (tile emphasis) */}
                <Checkbox
                  label="{Checkbox label}"
                  name="c4"
                  checked={valA}
                  emphasizeSelected
                  onChange={setValA}
                />

                {/* Focused */}
                <div className="p-[0.25rem]">
                  <Checkbox label="{Checkbox label}" name="c5" />
                </div>

                {/* Focused + Selected */}
                <div className="p-[0.25rem]">
                  <Checkbox label="{Checkbox label}" name="c6" checked emphasizeSelected />
                </div>

                {/* Disabled */}
                <Checkbox label="{Checkbox label}" name="c7" disabled />

                {/* Disabled selected */}
                <Checkbox label="{Checkbox label}" name="c8" checked disabled emphasizeSelected />
              </div>

              {/* <div className="mt-[2rem]">
                <h2 className="mb-[1rem] font-medium text-text-primary">Interactive group</h2>
                <Checkbox
                  label="Left label"
                  name="grpA"
                  checked={group.a}
                  onChange={(v) => setGroup((s) => ({ ...s, a: v }))}
                  position="left"
                />
                <Checkbox
                  label="Right label"
                  name="grpB"
                  checked={group.b}
                  onChange={(v) => setGroup((s) => ({ ...s, b: v }))}
                  position="right"
                  emphasizeSelected
                  className="ml-[1rem]"
                />
              </div> */}
              {/* 
              <div className="w-full flex justify-center">
                <Pagination
                  totalPages={total}
                  currentPage={pageNumbers}
                  onPageChange={setPage}
                  siblingCount={1}
                />
              </div> */}
              <div className="w-full flex flex-col items-center justify-center mt-4">
                <div className="mb-3">
                  <Breadcrumb
                    items={[
                      { label: '{Label}', href: '/section' },
                      { label: '{Label}', href: '/section/sub' },
                      { label: '{Label}', href: '/section/sub/detail' },
                      { label: '{Label}', href: '/section/sub/detail/final' },
                    ]}
                  />
                </div>
              </div>

              {/* Indicators + Tabs demo */}
              <div className="w-full flex flex-col items-center justify-center mt-4">
                <div className="mb-3">
                  <IndicatorsPanel
                    total={5}
                    current={Math.max(0, pageNumbers - 1)}
                    onIndicatorClick={(p: number) => setPage(p + 1)}
                  />
                </div>

                {/* ✅ Render the Tabs demo block here */}
                <DemoTabsBlock />

                {/* TabItem — State Playground */}
                <div className="w-full max-w-5xl mt-8">
                  <h2 className="mb-3 text-text-primary font-medium">TabItem – States</h2>

                  {/* Not selected */}
                  <div className="mb-4">
                    <h3 className="mb-2 text-sm text-text-secondary">Not selected</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <TabItem label="Default (row)" onClick={() => {}} />
                      <TabItem label="Default (col)" direction="col" onClick={() => {}} />
                      <TabItem label="Disabled" disabled onClick={() => {}} />
                    </div>
                    <p className="mt-2 text-xs text-text-secondary">
                      Hover to see bg <code>#F2F0EE</code>, press to see bg <code>#E4E2DF</code>,
                      icon/text change to
                      <code> #3B3D3C</code> (hover) and <code>#303231</code> (press).
                    </p>
                  </div>

                  {/* Selected */}
                  <div className="mb-4">
                    <h3 className="mb-2 text-sm text-text-secondary">Selected</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <TabItem label="Selected (default)" active onClick={() => {}} />
                      <TabItem label="Selected (hover → #D0E1F0)" active onClick={() => {}} />
                      <TabItem label="Selected (press → #A6C6E3)" active onClick={() => {}} />
                    </div>
                    <p className="mt-2 text-xs text-text-secondary">
                      Default bottom border <code>#1F619B</code>. On hover: bottom border{' '}
                      <code>#164772</code>, bg
                      <code> #D0E1F0</code>, icon/text <code>#164772</code>. On press: bottom border{' '}
                      <code>#0B2741</code>, bg
                      <code> #A6C6E3</code>, icon/text <code>#0B2741</code>.
                    </p>
                  </div>

                  {/* Focus states */}
                  <div className="mb-4">
                    <h3 className="mb-2 text-sm text-text-secondary">Focus (keyboard)</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <TabItem label="Focus (not selected)" onClick={() => {}} />
                      <TabItem label="Focus (selected)" active onClick={() => {}} />
                    </div>
                    <p className="mt-2 text-xs text-text-secondary">
                      Use <kbd>Tab</kbd> to focus. Focus border is <code>2px</code> with{' '}
                      <code>var(--Colors-Border-Action-Focus, #0B2741)</code>. For selected, bottom
                      border stays <code>#1F619B</code> and icon/text are <code>#1F619B</code>.
                    </p>
                  </div>

                  {/* Disabled – Selected */}
                  <div className="mb-4">
                    <h3 className="mb-2 text-sm text-text-secondary">
                      Disabled (selected/not selected)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <TabItem label="Disabled (not selected)" disabled onClick={() => {}} />
                      <TabItem label="Disabled (selected)" active disabled onClick={() => {}} />
                    </div>
                  </div>
                </div>
              </div>
            </main>
          </>
        )}
      </div>
    </>
  );
};

export default Layout;
