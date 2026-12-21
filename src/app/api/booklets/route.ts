// /api/booklets — قراءات وتحميلات وتقييم الملازم بلا تسجيل دخول
import { NextRequest, NextResponse } from 'next/server'
import { createHash } from 'crypto'
import { db } from '@/lib/db'
import { BOOKLETS } from '@/lib/booklets'
import { checkRateLimit, rateLimitResponse, RATE_LIMITS } from '@/lib/rate-limit'

export const dynamic = 'force-dynamic'

const ip = (r: Request) => r.headers.get('cf-connecting-ip') || r.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
const shape = (s?: { reads: number; downloads: number; ratingSum: number; ratingCount: number } | null, dist: number[] = [0, 0, 0, 0, 0]) => ({
  reads: s?.reads ?? 0,
  downloads: s?.downloads ?? 0,
  avg: s && s.ratingCount ? Math.round((s.ratingSum / s.ratingCount) * 10) / 10 : 0,
  count: s?.ratingCount ?? 0,
  dist, // عدد التقييمات لكل من النجمة ١ إلى ٥
})
const distOf = (rows: { booklet: string; stars: number; _count: { _all: number } }[], id: string) => {
  const d = [0, 0, 0, 0, 0]
  for (const r of rows) if (r.booklet === id && r.stars >= 1 && r.stars <= 5) d[r.stars - 1] = r._count._all
  return d
}

export async function GET() {
  const rows = await db.bookletStat.findMany().catch(() => [])
  const votes = await db.bookletVote.groupBy({ by: ['booklet', 'stars'], _count: { _all: true } }).catch(() => [])
  const out: Record<string, ReturnType<typeof shape>> = {}
  for (const b of BOOKLETS) out[b.id] = shape(rows.find((r) => r.id === b.id), distOf(votes, b.id))
  return NextResponse.json(out, { headers: { 'cache-control': 'public, max-age=60' } })
}

export async function POST(request: NextRequest) {
  const rl = checkRateLimit(`bk:${ip(request)}`, RATE_LIMITS.REPORT)
  if (!rl.allowed) return rateLimitResponse(rl)
  const b = await request.json().catch(() => null)
  const id = String(b?.id ?? '')
  if (!BOOKLETS.some((x) => x.id === id)) return NextResponse.json({ error: 'invalid' }, { status: 400 })
  const action = b?.action
  if (action === 'read' || action === 'download') {
    const f = action === 'read' ? 'reads' : 'downloads'
    const s = await db.bookletStat.upsert({ where: { id }, create: { id, [f]: 1 }, update: { [f]: { increment: 1 } } })
    return NextResponse.json(shape(s))
  }
  if (action === 'rate') {
    const stars = Number(b?.stars)
    if (!Number.isInteger(stars) || stars < 1 || stars > 5) return NextResponse.json({ error: 'invalid' }, { status: 400 })
    const voter = createHash('sha256').update(`${ip(request)}|${request.headers.get('user-agent') ?? ''}`).digest('hex').slice(0, 32)
    const old = await db.bookletVote.findUnique({ where: { booklet_voter: { booklet: id, voter } } })
    await db.bookletVote.upsert({ where: { booklet_voter: { booklet: id, voter } }, create: { booklet: id, voter, stars }, update: { stars } })
    const s = await db.bookletStat.upsert({
      where: { id },
      create: { id, ratingSum: stars, ratingCount: 1 },
      update: { ratingSum: { increment: stars - (old?.stars ?? 0) }, ratingCount: { increment: old ? 0 : 1 } },
    })
    const votes = await db.bookletVote.groupBy({ by: ['booklet', 'stars'], where: { booklet: id }, _count: { _all: true } }).catch(() => [])
    return NextResponse.json(shape(s, distOf(votes, id)))
  }
  return NextResponse.json({ error: 'invalid' }, { status: 400 })
}
