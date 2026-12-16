// يكمّل وسوم المشاركة (og:title وog:description وog:url) لأي صفحة تنقصها، ويطابق og:url رابط canonical نفسه
import type { Metadata } from "next";
import { summary } from "@/lib/public-bank";

export function withOg(m0: Metadata): Metadata {
  // الوصف يُقص عند حد كلمة بلا «…» وبحد ١٥٥ حرفًا في كل الصفحات
  const m: Metadata = { ...m0, ...(m0.description ? { description: summary(m0.description) } : {}) };
  if (m.openGraph) return { ...m, openGraph: { ...m.openGraph, ...(m.openGraph.description ? { description: summary(String(m.openGraph.description)) } : {}) } };
  const t = m.title;
  const title = typeof t === "string" ? t : t && "absolute" in t ? (t.absolute ?? "") : "";
  const canonical = m.alternates?.canonical;
  const url = typeof canonical === "string" ? canonical : canonical instanceof URL ? canonical.toString() : undefined;
  return {
    ...m,
    openGraph: { type: "website", siteName: "تربوي", locale: "ar_SA", title, ...(m.description ? { description: m.description } : {}), ...(url ? { url } : {}), images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  };
}
