// الكتب التفاعلية: من يملكها، ومن يديرها
import { db } from '@/lib/db'
import { isAdmin } from '@/lib/admin'
import { getCurrentUser } from '@/lib/auth'

export const BOOK_IDS = ['phrasal-verbs'] as const
export const isBook = (id: unknown): id is string => BOOK_IDS.includes(id as (typeof BOOK_IDS)[number])

/** صاحبة الموقع: مفتاح الإدارة، أو حساب بريده المؤكَّد هو بريد الموقع نفسه */
export async function isOwner(): Promise<boolean> {
  if (await isAdmin()) return true
  const mail = (process.env.GMAIL_USER ?? '').trim().toLowerCase()
  const id = mail ? await getCurrentUser() : null
  if (!id) return false
  const u = await db.user.findUnique({ where: { id }, select: { email: true, emailVerified: true } }).catch(() => null)
  return !!u?.emailVerified && u.email.toLowerCase() === mail
}

export async function hasBook(userId: string | null, bookId: string): Promise<boolean> {
  if (!userId) return false
  return !!(await db.bookAccess.findUnique({ where: { userId_bookId: { userId, bookId } } }))
}

export const giveBook = (userId: string, bookId: string, source: string) =>
  db.bookAccess.upsert({ where: { userId_bookId: { userId, bookId } }, create: { userId, bookId, source }, update: {} })
