/**
 * This Layout is needed for Starter Kit.
 */
import React, { JSX, useState } from 'react';
import Head from 'next/head';
import { Field, DesignLibrary, Page, Placeholder } from '@sitecore-content-sdk/nextjs';
import Scripts from 'src/Scripts';
import { CardStaticMUI } from './UI/Components/TestComponents/CardStaticMUI';
import RadioButton from './UI/Components/Atoms/RadioButton';
import Checkbox from './UI/Components/Atoms/CheckBox';
import { StatusDot } from './UI/Components/Atoms/StatusDot';
import { ArcBadge } from './UI/Components/Atoms/Badge';
import { ActionBadge } from './UI/Components/Atoms/ActionBadge';
import { InfoChip } from './UI/Components/Atoms/InfoChip';
import { ButtonInfoChip } from './UI/Components/Atoms/ButtonInfoChip';
import Pagination from './UI/Components/Atoms/Pagination';
import IndicatorsPanel from './UI/Components/Atoms/IndicatorsPanel/IndicatorsPanel';
interface LayoutProps {
  page: Page;
}

interface RouteFields {
  [key: string]: unknown;
  Title?: Field;
}

const Layout = ({ page }: LayoutProps): JSX.Element => {
  const { layout, mode } = page;
  const { route } = layout.sitecore;
  const fields = route?.fields as RouteFields;
  const mainClassPageEditing = mode.isEditing ? 'editing-mode' : 'prod-mode';
  const importMapDynamic = () => import('.sitecore/import-map');
  const [val, setVal] = useState<string>('b'); // for the “selected tiles”

  const [valA, setValA] = useState<boolean>(true); // for the “selected tiles”
  const [group, setGroup] = useState<{ a: boolean; b: boolean }>({ a: false, b: true });
  const [pageNumbers, setPage] = React.useState(1);
  const total = 10;
  // loader state is derived inside the IndicatorsPanel composition when needed

  return (
    <>
      <Scripts />
      {/* <SitecoreStyles layoutData={layout} /> */}
      <Head>
        <title>{fields?.Title?.value?.toString() || 'Page'}</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* root placeholder for the app, which we add components to using route data */}
      <div className={mainClassPageEditing}>
        {mode.isDesignLibrary ? (
          <DesignLibrary loadImportMap={importMapDynamic} />
        ) : (
          <>
            {/* <header>
              <div id="header">
                {route && <Placeholder name="headless-header" rendering={route} />}
              </div>
            </header> */}
            <main>
              <div id="content">
                {route && <Placeholder name="headless-main" rendering={route} />}
              </div>
              <main className="min-h-screen bg-gray-50 p-[2rem]">
                <div className="flex flex-col gap-3">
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
                </div>
                <ActionBadge text="XXX" size="small" />
                <ActionBadge text="XXX" size="medium" />
                <ActionBadge text="XXX" size="large" />

                <div className="grid grid-cols-2 gap-[1rem] max-w-[40rem]">
                  {/* Default */}
                  <RadioButton
                    label="{Radio label}"
                    name="r1"
                    value="a"
                    checked={false}
                    onChange={() => {}}
                  />

                  {/* Selected (right column style with selected tint) */}
                  <RadioButton
                    label="{Radio label}"
                    name="r2"
                    value="b"
                    checked
                    emphasizeSelected
                    onChange={() => {}}
                  />

                  {/* Hover (simulate by instruction text; real hover handled by CSS) */}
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

                <div className="mt-[2rem]">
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
                </div>
              </main>
              <ActionBadge text="XXX" size="small" variant="invert" />
              <ActionBadge text="XXX" size="medium" variant="invert" />
              <ActionBadge text="XXX" size="large" variant="invert" />
              <CardStaticMUI />
              <ActionBadge text="Default" />
              <ActionBadge text="Invert" variant="invert" />
              <ActionBadge text="Error" variant="error" />
              <ActionBadge text="Info" variant="info" />
              <ActionBadge text="Warn" variant="warning" />
            </main>
            <div className="space-y-3">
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
            </div>
            <main className="min-h-screen bg-gray-50 p-[2rem]">
              <div className="grid grid-cols-2 gap-[1rem] max-w-[40rem]">
                {/* Default */}
                <Checkbox label="{Checkbox label}" name="c1" checked={false} onChange={() => {}} />

                {/* Selected (right column style with selected tint) */}
                <Checkbox
                  label="{Checkbox label}"
                  name="c2"
                  checked
                  emphasizeSelected
                  onChange={() => {}}
                />

                {/* Hover (real hover handled by CSS) */}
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

              <div className="mt-[2rem]">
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
              </div>
              <div className="w-full flex justify-center">
                <Pagination
                  totalPages={total}
                  currentPage={pageNumbers}
                  onPageChange={setPage}
                  siblingCount={1} // set 0 or 2 depending on density you want
                />
              </div>
              <div className="w-full flex flex-col items-center justify-center mt-4">
                {/* IndicatorsPanel: composed demo (dots + loader) */}
                <div className="mb-3">
                  <IndicatorsPanel
                    total={5}
                    current={Math.max(0, pageNumbers - 1)}
                    onIndicatorClick={(p: number) => setPage(p + 1)}
                  />
                </div>
              </div>
            </main>
            {/* <footer>
              <div id="footer">
                {route && <Placeholder name="headless-footer" rendering={route} />}
              </div>
            </footer> */}
          </>
        )}
      </div>
    </>
  );
};

export default Layout;
