import { notFound } from 'next/navigation';
import { query } from '@/lib/db';
import StatsClient from '@/app/components/StatsClient';

export const dynamic = 'force-dynamic';

export default async function CodeStatsPage(props) {
  const params = await props.params;
  const { code } = params;

  const res = await query(
    'SELECT target, total_clicks, last_clicked FROM links WHERE code = $1',
    [code]
  );

  if (res.rowCount === 0) {
    notFound(); // triggers 404 page
  }

  return <StatsClient code={code} link={res.rows[0]} />;
}
