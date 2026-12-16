// يكمّل وسوم المشاركة (og:title وog:description وog:url) لأي صفحة تنقصها، ويطابق og:url رابط canonical نفسه
import type { Metadata } from "next";

export function withOg(m: Metadata): Metadata {
  if (m.openGraph) return m;
  const t = m.title;
  const title = typeof t === "string" ? t : t && "absolute" in t ? (t.absolute ?? "") : "";
  const canonical = m.alternates?.canonical;
  const url = typeof canonical === "string" ? canonical : canonical instanceof URL ? canonical.toString() : undefined;
  return {
    ...m,
    openGraph: { type: "website", siteName: "تربوي", locale: "ar_AR", title, ...(m.description ? { description: m.description } : {}), ...(url ? { url } : {}), images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  };
}
