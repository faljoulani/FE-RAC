// pages/survey.tsx
import * as React from 'react';
import type { GetStaticProps, NextPage } from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';

type Props = {
  buildTimeISO: string;
};

export const getStaticProps: GetStaticProps<Props> = async () => {
  return {
    props: {
      buildTimeISO: new Date().toISOString(),
    },
    // Optional: re-generate the page in the background at most once every 5 minutes
    revalidate: 300,
  };
};

const SurveyPage: NextPage<Props> = ({ buildTimeISO }) => {
  const { locale = 'en' } = useRouter();

  const t = {
    en: {
      title: 'Survey',
      desc: 'Dummy Survey page rendered by a Next.js TS component with Tailwind.',
      builtAt: 'Built at',
    },
    ar: {
      title: 'استبيان',
      desc: 'صفحة استبيان تجريبية مُولدة بواسطة مكوّن Next.js مع Tailwind.',
      builtAt: 'وقت البناء',
    },
  } as const;

  const copy = (t as any)[locale] ?? t.en;

  return (
    <>
      <Head>
        <title>{copy.title}</title>
        <meta name="description" content={copy.desc} />
        {/* If you have a public base URL, uncomment and set:
        <link rel="canonical" href={`${process.env.NEXT_PUBLIC_BASE_URL}/${locale !== 'en' ? `${locale}/` : ''}survey`} />
        */}
      </Head>

      <main className="min-h-screen bg-gray-50">
        <div className="mx-auto max-w-3xl px-4 py-10">
          <h1 className="text-3xl font-semibold text-gray-900">{copy.title}</h1>
          <p className="mt-2 text-gray-600">{copy.desc}</p>

          <div className="mt-6 rounded-lg border border-gray-200 bg-white p-4 text-sm text-gray-700">
            <span className="font-medium">{copy.builtAt}:</span>{' '}
            <time dateTime={buildTimeISO}>{new Date(buildTimeISO).toLocaleString(locale)}</time>
            <span className="ml-2 text-gray-400">(SSG{` + `}ISR)</span>
          </div>
        </div>
      </main>
    </>
  );
};

export default SurveyPage;
