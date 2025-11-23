'use client';

export default function StatsClient({ code, link }) {
  return (
    <main className="bg-white p-8 rounded-lg shadow max-w-xl mx-auto my-12">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-900">
        Stats for: <span className="font-mono text-indigo-600">{code}</span>
      </h1>

      <section className="space-y-6 text-gray-800 text-lg">
        <p>
          <strong>Target URL:</strong>{' '}
          <a
            href={link.target}
            target="_blank"
            rel="noreferrer"
            className="text-indigo-600 underline hover:text-indigo-800 transition"
          >
            {link.target}
          </a>
        </p>

        <p>
          <strong>Total Clicks:</strong>{' '}
          <span className="font-semibold">{link.total_clicks}</span>
        </p>

        <p>
          <strong>Last Clicked:</strong>{' '}
          <span>{link.last_clicked ? new Date(link.last_clicked).toLocaleString() : '-'}</span>
        </p>
      </section>
    </main>
  );
}
