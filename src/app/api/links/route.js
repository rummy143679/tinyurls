import { NextResponse } from 'next/server'
import { query, createTables } from '@/lib/db'
import { isValidCode, isValidUrl } from '@/lib/validators'

createTables()  // ensure table exists on cold start

export async function GET() {
  // List all links
  const res = await query('SELECT * FROM links ORDER BY code ASC')
  return NextResponse.json(res.rows)
}

export async function POST(req) {
  const body = await req.json()
  const { target, code } = body

  if (!target || !isValidUrl(target)) {
    return NextResponse.json({ error: 'Invalid URL' }, { status: 400 })
  }
  if (code && !isValidCode(code)) {
    return NextResponse.json({ error: 'Invalid code format' }, { status: 400 })
  }

  const shortCode = code ?? Math.random().toString(36).slice(2, 8)

  try {
    await query(
      'INSERT INTO links(code, target) VALUES ($1, $2)',
      [shortCode, target]
    )
  } catch (err) {
    console.log(err.code)
    if (err.code === '23505') { // unique violation
      return NextResponse.json({ error: 'Code exists' }, { status: 409 })
    }
    throw err
  }
  return NextResponse.json({ code: shortCode, target, totalClicks: 0, lastClicked: null })
}
