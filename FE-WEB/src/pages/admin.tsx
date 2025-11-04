// src/pages/survey.tsx
import type { GetServerSideProps, NextPage } from 'next';

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  return { props: { now: new Date().toISOString() } };
};

const Survey: NextPage<{ now: string }> = ({ now }) => (
  <main>
    <h1>SSR Survey</h1>
    <p>{now}</p>
  </main>
);

export default Survey;
