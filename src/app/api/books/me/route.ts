// /api/books/me — ما يراه الزائر من كتاب: هل دخل، وهل يملكه، والسعر وطريقة الدفع
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'
import { hasBook, isBook, isOwner } from '@/lib/books'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const bookId = request.nextUrl.searchParams.get('book')
  if (!isBook(bookId)) return NextResponse.json({ error: 'not_found' }, { status: 404 })
  const userId = await getCurrentUser()
  const b = await db.book.findUnique({ where: { id: bookId }, select: { open: true, price: true, payNote: true, fileAt: true } }).catch(() => null)
  const owner = await isOwner()
  const has = owner || (await hasBook(userId, bookId).catch(() => false))
  const order = userId && !has ? await db.bookOrder.findUnique({ where: { userId_bookId: { userId, bookId } }, select: { status: true } }).catch(() => null) : null
  const open = !!b?.open && !!b.fileAt
  return NextResponse.json(
    { signedIn: !!userId, has: has && !!b?.fileAt, owner, open, price: open ? b!.price : '', payNote: userId && open ? b!.payNote : '', order: order?.status ?? null },
    { headers: { 'cache-control': 'private, no-store' } },
  )
}
