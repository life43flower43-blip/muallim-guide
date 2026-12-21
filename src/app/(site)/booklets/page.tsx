// صفحة الملازم: قائمة الملازم الجاهزة للتحميل
import type { Metadata } from "next";
import { Download } from "lucide-react";
import { withOg } from "@/lib/og";
import { SITE_URL } from "@/lib/public-bank";
import { Crumbs } from "@/components/site/Blocks";
import { BookletMini } from "@/components/site/BookletActions";
import Link from "@/components/NoPrefetchLink";

export const metadata: Metadata = withOg({
  title: "الملازم | تربوي",
  description: "ملازم PDF مجانية في نظريات التعلم والإعداد التربوي، للتحميل والقراءة.",
  alternates: { canonical: `${SITE_URL}/booklets` },
});

const BOOKLETS = [
  { href: "/booklets/piaget", cover: "/booklets/preview/piaget-01.webp", file: "/booklets/piaget-booklet.pdf", t: "ملزمة نظرية بياجيه", d: "النمو المعرفي: التمثل والمواءمة والمراحل الأربع، مع ٦٧ سؤال مراجعة بمفتاح إجاباتها للاختبارات الجامعية واختبارات التوظيف." },
  { href: "/booklets/vygotsky", cover: "/booklets/preview/vygotsky-01.webp", file: "/booklets/vygotsky-booklet.pdf", t: "ملزمة النظرية الاجتماعية الثقافية", d: "نظرية فيجوتسكي: الاستدخال والوساطة واللغة والتفكير ومنطقة النمو القريبة والسقالات." },
];

export default function Booklets() {
  return (
    <div className="mx-auto max-w-4xl">
      <Crumbs items={[{ label: "الملازم" }]} />
      <h1 className="font-display text-[30px] font-extrabold leading-[1.4] text-[#14302A] sm:text-[36px]">الملازم</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {BOOKLETS.map((b) => (
          <div key={b.href} className="flex flex-col rounded-2xl border border-[#E2ECE6] bg-white p-3 text-center">
            <BookletMini id={b.href.split("/").pop()!} />
            <Link href={b.href} className="mt-2 block overflow-hidden rounded-xl border border-[#E2ECE6]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.cover} alt={b.t} width={600} height={800} loading="lazy" className="aspect-[3/4] w-full object-cover object-top" />
            </Link>
            <h2 className="mt-3 text-[16px] font-extrabold leading-7 text-[#14302A]"><Link href={b.href} className="hover:text-[#136F5C]">{b.t}</Link></h2>
            <div className="mt-auto grid grid-cols-2 gap-2 pt-3">
              <Link href={b.href} className="rounded-lg bg-[#C5E5DF] py-2 text-[14px] font-extrabold text-[#14302A]">قراءة</Link>
              <a href={b.file} download className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#168477] py-2 text-[14px] font-extrabold text-white"><Download className="h-4 w-4" /> تحميل</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
