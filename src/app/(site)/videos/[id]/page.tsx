// صفحة مشاهدة: الفيديو هو المحتوى الرئيسي للصفحة
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { withOg } from "@/lib/og";
import { SITE_URL } from "@/lib/public-bank";
import { Crumbs } from "@/components/site/Blocks";
import { siteVideos } from "@/lib/videos";
import Link from "@/components/NoPrefetchLink";

export const dynamicParams = false;
export function generateStaticParams() { return siteVideos().map((v) => ({ id: v.id })); }

const withZone = (d: string) => (/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T00:00:00+03:00` : d);
const find = (id: string) => siteVideos().find((x) => x.id === id);

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const v = find(id);
  if (!v) return {};
  const url = `${SITE_URL}/videos/${v.id}`;
  const img = v.thumb.startsWith("http") ? v.thumb : `${SITE_URL}${v.thumb}`;
  return withOg({
    title: `${v.title} | تربوي`, description: v.description, alternates: { canonical: url },
    openGraph: { type: "video.other", siteName: "تربوي", locale: "ar_SA", title: v.title, description: v.description, url, images: [{ url: img }] },
    twitter: { card: "summary_large_image", images: [img] },
  });
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const v = find(id);
  if (!v) notFound();
  const img = v.thumb.startsWith("http") ? v.thumb : `${SITE_URL}${v.thumb}`;
  const ld = {
    "@context": "https://schema.org", "@type": "VideoObject", name: v.title, description: v.description, thumbnailUrl: img,
    uploadDate: withZone(v.uploadDate), duration: v.duration, inLanguage: "ar",
    ...(v.kind === "yt" ? { embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}` } : { contentUrl: `${SITE_URL}${v.src}` }),
  };
  return (
    <div className="mx-auto max-w-2xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Crumbs items={[{ href: "/videos", label: "الفيديوهات" }, { label: v.title }]} />
      <h1 className="font-display text-[20px] font-extrabold leading-[1.5] text-[#14302A] sm:text-[24px]">{v.title}</h1>
      <div className="mx-auto mt-5 max-w-[340px]">
        {v.kind === "yt"
          ? <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}`} title={v.title} allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen className="aspect-[9/16] w-full rounded-2xl border border-[#C5E5DF] bg-[#fbfbf8]" />
          : <video src={v.src} poster={v.thumb} controls playsInline preload="metadata" width={720} height={1280} className="h-auto w-full rounded-2xl border border-[#C5E5DF] bg-[#fbfbf8]" />}
      </div>
      <p className="mt-5 text-[16px] leading-8 text-[#2E4A42]">{v.description}</p>
      <Link href={`/articles/${v.slug}`} className="mt-5 flex h-12 items-center justify-center rounded-xl bg-[#168477] px-5 text-[15px] font-bold text-white">اقرأ المقال: {v.articleTitle}</Link>
    </div>
  );
}
