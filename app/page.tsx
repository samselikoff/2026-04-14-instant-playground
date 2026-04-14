import { Suspense } from 'react';

export default async function Home() {
  return <SlowRSC />;
}

async function SlowRSC() {
  await new Promise((resolve) => setTimeout(resolve, 1_000));

  return <p>Data: </p>;
}
