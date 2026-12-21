// صفحة الفيديوهات: كل فيديو له صفحة مشاهدة خاصة
import type { Metadata } from "next";
import { withOg } from "@/lib/og";
import { SITE_URL } from "@/lib/public-bank";
import { Crumbs } from "@/components/site/Blocks";
import { siteVideos } from "@/lib/videos";
import Link from "@/components/NoPrefetchLink";

export const metadata: Metadata = withOg({
  title: "فيديوهات الأسئلة المحلولة | تربوي",
  description: "فيديوهات قصيرة تحل أسئلة اختبار الرخصة المهنية للمعلمين وتشرح سبب الإجابة الصحيحة.",
  alternates: { canonical: `${SITE_URL}/videos` },
});

export default function Videos() {
  const list = siteVideos();
  return (
    <div className="mx-auto max-w-4xl">
      <Crumbs items={[{ label: "الفيديوهات" }]} />
      <h1 className="font-display text-[20px] font-extrabold leading-[1.4] text-[#14302A] sm:text-[24px]">الفيديوهات</h1>
      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {list.map((v) => (
          <Link key={v.id} href={`/videos/${v.id}`} className="block overflow-hidden rounded-2xl border border-[#E2ECE6] bg-white hover:border-[#168477]">
            <img src={v.thumb} alt={v.title} width={480} height={360} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <p className="p-3 text-[14px] font-extrabold leading-6 text-[#14302A]">{v.title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
