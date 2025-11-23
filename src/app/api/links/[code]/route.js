import { NextResponse } from 'next/server'
import { query } from '@/lib/db'          // Your DB query function
import { isValidCode } from '@/lib/validators'  // Your code validator

export async function DELETE(req, { params }) {
  const { code } = await params  // Await here

  if (!code || !isValidCode(code)) {
    return NextResponse.json({ error: 'Invalid or missing code' }, { status: 400 })
  }

  try {
    const res = await query('DELETE FROM links WHERE code = $1 RETURNING *', [code])

    if (res.rowCount === 0) {
      return NextResponse.json({ error: 'Code not found' }, { status: 404 })
    }

    return NextResponse.json({ message: 'Link deleted', code })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
