// /api/books/manage — لصاحبة الموقع فقط: السعر، ملف الكتاب، الطلبات، وإعطاء الكتاب أو سحبه
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { giveBook, isBook, isOwner } from '@/lib/books'

export const dynamic = 'force-dynamic'
const no = (error: string, status = 400) => NextResponse.json({ error }, { status })

export async function GET(request: NextRequest) {
  if (!(await isOwner())) return no('unauthorized', 401)
  const bookId = request.nextUrl.searchParams.get('book')
  if (!isBook(bookId)) return no('not_found', 404)
  const book = await db.book.findUnique({ where: { id: bookId }, select: { open: true, price: true, payNote: true, fileAt: true } })
  const orders = await db.bookOrder.findMany({ where: { bookId, status: 'pending' }, orderBy: { createdAt: 'asc' }, take: 100 })
  const owned = await db.bookAccess.findMany({ where: { bookId }, orderBy: { createdAt: 'desc' }, take: 200 })
  const ids = [...new Set([...orders, ...owned].map((x) => x.userId))]
  const users = new Map((await db.user.findMany({ where: { id: { in: ids } }, select: { id: true, name: true, email: true } })).map((u) => [u.id, u]))
  const who = (x: { userId: string; createdAt: Date }) => ({ userId: x.userId, name: users.get(x.userId)?.name ?? 'حساب محذوف', email: users.get(x.userId)?.email ?? '', at: x.createdAt })
  return NextResponse.json({ book, orders: orders.map((o) => ({ ...who(o), note: o.note })), owned: owned.map((o) => ({ ...who(o), source: o.source })) }, { headers: { 'cache-control': 'no-store' } })
}

export async function POST(request: NextRequest) {
  if (!(await isOwner())) return no('unauthorized', 401)
  // طلب من صفحة الموقع نفسها فقط
  const origin = request.headers.get('origin')
  if (origin && new URL(origin).host !== (request.headers.get('host') ?? request.nextUrl.host)) return no('forbidden', 403)
  const b = (await request.json().catch(() => ({}))) as Record<string, unknown>
  const bookId = b.book
  if (!isBook(bookId)) return no('not_found', 404)
  const userId = String(b.userId ?? '')
  switch (b.action) {
    case 'settings': {
      const data = { open: b.open === true, price: String(b.price ?? '').trim().slice(0, 60), payNote: String(b.payNote ?? '').trim().slice(0, 1200) }
      if (data.open && (!data.price || !data.payNote)) return no('اكتبي السعر وطريقة الدفع أوّلًا')
      await db.book.upsert({ where: { id: bookId }, create: { id: bookId, ...data }, update: data })
      return NextResponse.json({ ok: true })
    }
    case 'file': {
      const content = String(b.content ?? '')
      if (content.length < 100_000 || content.length > 5_000_000 || !/^\s*<!doctype html>/i.test(content) || !content.includes('pvbook3')) return no('هذا ليس ملفّ الكتاب')
      await db.book.upsert({ where: { id: bookId }, create: { id: bookId, content, fileAt: new Date() }, update: { content, fileAt: new Date() } })
      return NextResponse.json({ ok: true })
    }
    case 'approve': {
      const o = await db.bookOrder.findUnique({ where: { userId_bookId: { userId, bookId } } })
      if (!o) return no('الطلب غير موجود', 404)
      await giveBook(userId, bookId, 'order')
      await db.bookOrder.update({ where: { id: o.id }, data: { status: 'done' } })
      return NextResponse.json({ ok: true })
    }
    case 'refuse':
      await db.bookOrder.updateMany({ where: { userId, bookId }, data: { status: 'refused' } })
      return NextResponse.json({ ok: true })
    case 'gift': {
      const u = await db.user.findUnique({ where: { email: String(b.email ?? '').trim().toLowerCase() }, select: { id: true } })
      if (!u) return no('لا حساب بهذا البريد. يجب أن ينشئ صاحبه حسابًا أوّلًا', 404)
      await giveBook(u.id, bookId, 'gift')
      return NextResponse.json({ ok: true })
    }
    case 'remove':
      await db.bookAccess.deleteMany({ where: { userId, bookId } })
      return NextResponse.json({ ok: true })
  }
  return no('invalid')
}
