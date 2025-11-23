'use client';

import { useRouter } from 'next/navigation';

export default function ViewStatsButton({ code }) {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push(`/code/${code}`)}
      type="button"
      title={`View stats for code ${code}`}
      aria-label={`View stats for code ${code}`}
      className="ml-4 inline-flex items-center space-x-1 text-indigo-600 hover:text-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded transition"
    >
      {/* Optional icon, remove if you prefer text only */}
      <span className="font-medium text-sm">Stats</span>
    </button>
  );
}
