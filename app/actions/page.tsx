import { updateTag } from 'next/cache';

export default function Page() {
  return (
    <div>
      <form
        action={async () => {
          'use server';
          updateTag('random-number');
        }}
      >
        <button className="bg-blue-500 text-white font-medium px-2 py-1 rounded text-sm">
          Revalidate
        </button>
      </form>
    </div>
  );
}
