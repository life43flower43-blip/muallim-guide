// صفحة ملزمة: عنوان وغلاف وبطاقتا قراءة وتحميل وقارئ المعاينة
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { withOg } from "@/lib/og";
import { SITE_URL } from "@/lib/public-bank";
import { BOOKLETS } from "@/lib/booklets";
import { enoughText, robotsFor } from "@/lib/enough-text";
import BookletView from "@/components/site/BookletView";

export const dynamicParams = false;
export function generateStaticParams() { return BOOKLETS.map((b) => ({ id: b.id })); }

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const b = BOOKLETS.find((x) => x.id === id);
  if (!b) return {};
  const url = `${SITE_URL}/booklets/${b.id}`;
  const img = `${SITE_URL}/booklets/og/${b.id}.jpg`;
  return withOg({
    title: `${b.title} | تربوي`, description: b.desc, ...robotsFor(enoughText(b)), alternates: { canonical: url },
    openGraph: { type: "website", siteName: "تربوي", locale: "ar_SA", title: `${b.title} | تربوي`, description: b.desc, url, images: [{ url: img, width: 467, height: 662 }] },
    twitter: { card: "summary_large_image", images: [img] },
  });
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const b = BOOKLETS.find((x) => x.id === id);
  if (!b) notFound();
  return <BookletView id={b.id} title={b.title} desc={b.desc} pages={b.pages} related={b.related} />;
}
