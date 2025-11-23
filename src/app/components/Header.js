import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8 h-16">
        <Link href="/" className="text-2xl font-extrabold text-indigo-600 hover:text-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded">
          TinyLink
        </Link>
        <nav aria-label="Primary Navigation">
          <Link href="/" className="mr-6 text-gray-700 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded transition">
            Dashboard
          </Link>
          <Link href="/healthz" className="text-gray-700 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded transition">
            Health Check
          </Link>
        </nav>
      </div>
    </header>
  );
}