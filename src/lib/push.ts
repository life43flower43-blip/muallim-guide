// إرسال الإشعارات من الخادم بمفاتيح VAPID — تعمل حين تُضبط متغيرات البيئة فقط
import webpush from 'web-push'
import { createECDH } from 'crypto'

const PRIVATE = (process.env.VAPID_PRIVATE_KEY ?? '').trim()
// المفتاح العام يُشتق من الخاص دائمًا: لو اختلف المتغيّران في الإعدادات رفضت Google الإرسال (403 invalid JWT)
function derivePublic(): string {
  try {
    const e = createECDH('prime256v1')
    e.setPrivateKey(Buffer.from(PRIVATE, 'base64url'))
    return e.getPublicKey().toString('base64url')
  } catch {
    return (process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? '').trim()
  }
}
const PUBLIC = PRIVATE ? derivePublic() : ''
/** المفتاح العام الذي يشترك به الجهاز (مطابق للخاص) */
export const vapidPublicKey = () => PUBLIC

export const pushConfigured = () => Boolean(PUBLIC && PRIVATE)

let ready = false
function setup() {
  if (ready || !pushConfigured()) return
  webpush.setVapidDetails(`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'support@turbawy.app'}`, PUBLIC, PRIVATE)
  ready = true
}

/** آخر خطأ إرسال (للتشخيص في الاختبار التجريبي): رمز الحالة والخادم والرسالة، بلا مفاتيح */
export let lastPushError = ''

export type PushPayload = { title: string; body: string; url?: string; tag?: string }

/** يرسل إشعارًا واحدًا، ويعيد «gone» إذا لم يعد الاشتراك صالحًا فيُحذف */
export async function sendPush(sub: { endpoint: string; p256dh: string; auth: string }, payload: PushPayload): Promise<'ok' | 'gone' | 'error'> {
  setup()
  try {
    // التشفير من web-push، والإرسال بـ fetch فيعمل في Node وفي خادم كلاودفلير
    const req = webpush.generateRequestDetails({ endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } }, JSON.stringify(payload), { TTL: 6 * 3600, urgency: 'high' }) // أولوية عالية في FCM: يصل فورًا ويوقظ الجوال
    const headers = Object.fromEntries(Object.entries(req.headers).map(([k, v]) => [k, String(v)]))
    delete headers['Content-Length']
    const res = await fetch(req.endpoint, { method: req.method, headers, body: req.body as unknown as BodyInit })
    if (res.ok) return 'ok'
    lastPushError = `${res.status} ${new URL(sub.endpoint).host} ${(await res.text().catch(() => '')).slice(0, 300)}`
    return res.status === 404 || res.status === 410 ? 'gone' : 'error'
  } catch (e) {
    lastPushError = `- ${new URL(sub.endpoint).host} ${String((e as Error).message ?? e).slice(0, 300)}`
    return 'error'
  }
}

/** اليوم المحلي لجهاز بفرق توقيته (بالدقائق كما يعطيها getTimezoneOffset) */
export function localDay(tzOffset: number, now = new Date()): string {
  return new Date(now.getTime() - tzOffset * 60_000).toISOString().slice(0, 10)
}
