import { cacheTag } from 'next/cache';
import { Suspense } from 'react';

export default async function Home() {
  return (
    <div>
      <p>Home page</p>
      <Suspense fallback={<p>Loading...</p>}>
        <RandomNumber />
      </Suspense>
    </div>
  );
}

async function RandomNumber() {
  const randomNumber = await getRandomNumber();

  return <p>{randomNumber}</p>;
}

async function getRandomNumber() {
  'use cache';
  cacheTag('random-number');
  await new Promise((resolve) => setTimeout(resolve, 2_000));

  return Math.random();
}
