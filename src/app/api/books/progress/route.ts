// /api/books/progress — تقدّم القارئ في كتابه (الدروس والمراجعة والملاحظات)، لمن يملك الكتاب فقط
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'
import { hasBook, isBook, isOwner } from '@/lib/books'
import { checkRateLimitShared, rateLimitResponse, RATE_LIMITS } from '@/lib/rate-limit'

export const dynamic = 'force-dynamic'
const MAX = 300_000

async function reader(request: NextRequest) {
  const bookId = request.nextUrl.searchParams.get('book')
  const userId = await getCurrentUser()
  if (!isBook(bookId) || !userId) return null
  return (await hasBook(userId, bookId)) || (await isOwner()) ? { userId, bookId } : null
}

export async function GET(request: NextRequest) {
  const who = await reader(request)
  if (!who) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const row = await db.bookProgress.findUnique({ where: { userId_bookId: who } })
  let data: unknown = null
  try { data = row ? JSON.parse(row.data) : null } catch {}
  return NextResponse.json({ data }, { headers: { 'cache-control': 'private, no-store' } })
}

export async function PUT(request: NextRequest) {
  const who = await reader(request)
  if (!who) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const rl = await checkRateLimitShared(`book-progress:${who.userId}`, RATE_LIMITS.PROGRESS_SAVE)
  if (!rl.allowed) return rateLimitResponse(rl)
  const text = await request.text()
  if (text.length > MAX) return NextResponse.json({ error: 'too_large' }, { status: 413 })
  let v: { at?: number } | null = null
  try { v = JSON.parse(text) } catch {}
  if (!v || typeof v !== 'object' || Array.isArray(v)) return NextResponse.json({ error: 'invalid' }, { status: 400 })
  // هاتف قديم لا يعيد ما مسحه القارئ من هاتف آخر
  const old = await db.bookProgress.findUnique({ where: { userId_bookId: who } })
  let reset = 0
  try { reset = old ? Number(JSON.parse(old.data).rs) || 0 : 0 } catch {}
  if (reset > (Number(v.at) || 0)) return NextResponse.json({ error: 'outdated' }, { status: 409 })
  await db.bookProgress.upsert({ where: { userId_bookId: who }, create: { ...who, data: text }, update: { data: text } })
  return NextResponse.json({ ok: true })
}
