// /api/books/order — طلب شراء: يُحفظ وينتظر تأكيد الدفع من صاحبة الموقع
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'
import { hasBook, isBook } from '@/lib/books'
import { sendMail } from '@/lib/mailer'
import { checkRateLimitShared, rateLimitResponse, RATE_LIMITS } from '@/lib/rate-limit'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  const userId = await getCurrentUser()
  if (!userId) return NextResponse.json({ error: 'ادخل إلى حسابك أولًا' }, { status: 401 })
  const rl = await checkRateLimitShared(`book-order:${userId}`, RATE_LIMITS.AUTH_REGISTER)
  if (!rl.allowed) return rateLimitResponse(rl)
  const body = (await request.json().catch(() => ({}))) as { book?: string; note?: string }
  const bookId = body.book
  if (!isBook(bookId)) return NextResponse.json({ error: 'not_found' }, { status: 404 })
  const b = await db.book.findUnique({ where: { id: bookId }, select: { open: true, fileAt: true } })
  if (!b?.open || !b.fileAt) return NextResponse.json({ error: 'الشراء غير مفتوح الآن' }, { status: 409 })
  if (await hasBook(userId, bookId)) return NextResponse.json({ ok: true, has: true })
  const note = String(body.note ?? '').trim().slice(0, 300)
  await db.bookOrder.upsert({
    where: { userId_bookId: { userId, bookId } },
    create: { userId, bookId, note },
    update: { note, status: 'pending' },
  })
  // تنبيه لصاحبة الموقع؛ تعثّر البريد لا يُفشل الطلب
  if (process.env.GMAIL_USER) await sendMail(process.env.GMAIL_USER, 'طلب شراء جديد', '<p dir="rtl">وصل طلب شراء كتاب. افتحي صفحة إدارة الكتب: https://tarbawye.com/books/manage</p>').catch(() => false)
  return NextResponse.json({ ok: true })
}
