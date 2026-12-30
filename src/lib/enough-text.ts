// الصفحة التي نصها أقل من هذا الحد تبقى مفتوحة للزائر، ولا تُعرض في بحث جوجل حتى تُوسَّع
import type { Metadata } from "next";

export const MIN_WORDS = 700;

/** عدد كلمات كل النصوص داخل أي كائن بيانات */
export function textWords(o: unknown): number {
  if (typeof o === "string") return o.split(/\s+/).filter(Boolean).length;
  if (Array.isArray(o)) return o.reduce((n: number, x) => n + textWords(x), 0);
  if (o && typeof o === "object") return Object.values(o).reduce((n: number, x) => n + textWords(x), 0);
  return 0;
}

export const enoughText = (...parts: unknown[]) => textWords(parts) >= MIN_WORDS;

/** وسم منع الفهرسة للصفحة القصيرة، ولا شيء للصفحة الكافية */
export const robotsFor = (ok: boolean): Pick<Metadata, "robots"> => (ok ? {} : { robots: { index: false, follow: true } });
