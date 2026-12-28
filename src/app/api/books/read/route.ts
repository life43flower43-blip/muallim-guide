// /api/books/read — الكتاب الكامل، لمن يملكه فقط
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'
import { hasBook, isBook, isOwner } from '@/lib/books'
import { requestOrigin } from '@/lib/request-origin'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const bookId = request.nextUrl.searchParams.get('book')
  if (!isBook(bookId)) return NextResponse.json({ error: 'not_found' }, { status: 404 })
  const away = () => NextResponse.redirect(`${requestOrigin(request)}/books/${bookId}`, { status: 302, headers: { 'cache-control': 'no-store' } })
  if (!(await hasBook(await getCurrentUser(), bookId)) && !(await isOwner())) return away()
  const meta = await db.book.findUnique({ where: { id: bookId }, select: { fileAt: true } })
  if (!meta?.fileAt) return away()
  const etag = `"${meta.fileAt.getTime().toString(36)}"`
  const headers = { 'cache-control': 'private, no-cache', etag, vary: 'cookie', 'x-robots-tag': 'noindex', 'x-content-type-options': 'nosniff', 'x-frame-options': 'SAMEORIGIN' }
  if (request.headers.get('if-none-match')?.replace(/^W\//, '') === etag) return new NextResponse(null, { status: 304, headers })
  const b = await db.book.findUnique({ where: { id: bookId }, select: { content: true } })
  return new NextResponse(b!.content, { headers: { ...headers, 'content-type': 'text/html; charset=utf-8' } })
}
