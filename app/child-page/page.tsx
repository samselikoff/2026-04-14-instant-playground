import { cookies } from 'next/headers';
import { Suspense } from 'react';

export const unstable_instant = {
  prefetch: 'static',
};

export default async function Page() {
  return (
    <Suspense fallback="Page suspense fallback...">
      <Slow />
    </Suspense>
  );
}

async function Slow() {
  // 'use cache: private';
  const c = await cookies();
  await new Promise((resolve) => setTimeout(resolve, 1_000));

  return <p>cookie count: {c.getAll().length}</p>;
}
