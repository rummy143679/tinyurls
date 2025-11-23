import { NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function POST(req, { params }) {
    const { code } = await params
    console.log(code);
    const res = await query(
        'UPDATE links SET total_clicks = total_clicks + 1, last_clicked = NOW() WHERE code = $1 RETURNING *',
        [code]
    )
    if (res.rowCount === 0) {
        return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }
    return NextResponse.json(res.rows[0])
}


export async function GET(req, { params }) {
    const { code } = await params
    const res = await query('SELECT * FROM links WHERE code = $1', [code])
    if (res.rowCount === 0) {
        return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }
    return NextResponse.json(res.rows[0])
}

export async function DELETE(req, { params }) {
    const { code } = await params
    await query('DELETE FROM links WHERE code = $1', [code])
    return NextResponse.json({ ok: true })
}
