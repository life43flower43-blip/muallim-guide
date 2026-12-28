// إلى أين يعود المستخدم بعد الدخول: صفحات الكتب فقط، حتى لا يُستغل الرابط للنقل إلى موقع آخر
export const NEXT_COOKIE = 'turbawy_next'
export const safeNext = (p?: string | null) => (p && /^\/books\/[a-z0-9-]{1,40}$/.test(p) ? p : null)
