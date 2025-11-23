import { redirect, notFound } from 'next/navigation'
import { query } from '@/lib/db'

export const dynamic = 'force-dynamic' // always fetch fresh for each request

export default async function LinkPage({ params }) {
  const { code } = await params
  const res = await query('SELECT target, total_clicks FROM links WHERE code = $1', [code])

  // If link does not exist, show 404 page
  if (res.rowCount === 0) {
    notFound()
  }

  // Increment click count (fire and forget)
  query(
    'UPDATE links SET total_clicks = total_clicks + 1, last_clicked = NOW() WHERE code = $1',
    [code]
  ).catch(() => { })

  // Redirect to target URL
  redirect(res.rows[0].target)
}


