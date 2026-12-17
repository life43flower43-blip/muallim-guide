// صفحة الملازم: قائمة الملازم الجاهزة للتحميل
import type { Metadata } from "next";
import { Download } from "lucide-react";
import { withOg } from "@/lib/og";
import { SITE_URL } from "@/lib/public-bank";
import { Crumbs } from "@/components/site/Blocks";
import Link from "@/components/NoPrefetchLink";

export const metadata: Metadata = withOg({
  title: "الملازم | تربوي",
  description: "ملازم PDF مجانية في نظريات التعلم والإعداد التربوي، للتحميل والقراءة.",
  alternates: { canonical: `${SITE_URL}/booklets` },
});

const BOOKLETS = [
  { href: "/booklets/piaget", file: "/booklets/piaget-booklet.pdf", t: "ملزمة نظرية بياجيه", d: "النمو المعرفي: التمثل والمواءمة والمراحل الأربع، مع ٦٧ سؤال مراجعة بمفتاح إجاباتها للاختبارات الجامعية واختبارات التوظيف." },
  { href: "/booklets/vygotsky", file: "/booklets/vygotsky-booklet.pdf", t: "ملزمة النظرية الاجتماعية الثقافية", d: "نظرية فيجوتسكي: الاستدخال والوساطة واللغة والتفكير ومنطقة النمو القريبة والسقالات." },
];

export default function Booklets() {
  return (
    <div className="mx-auto max-w-4xl">
      <Crumbs items={[{ label: "الملازم" }]} />
      <h1 className="font-display text-[30px] font-extrabold leading-[1.4] text-[#14302A] sm:text-[36px]">الملازم</h1>
      <div className="mt-6 grid gap-4">
        {BOOKLETS.map((b) => (
          <div key={b.href} className="rounded-2xl border border-[#E2ECE6] bg-white p-5">
            <h2 className="text-[19px] font-extrabold text-[#14302A]"><Link href={b.href} className="hover:text-[#136F5C]">{b.t}</Link></h2>
            <p className="mt-2 text-[15px] leading-7 text-[#4A6158]">{b.d}</p>
            <a href={b.file} download className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#168477] px-5 py-2.5 text-[15px] font-extrabold text-white"><Download className="h-4 w-4" /> تحميل الملزمة</a>
          </div>
        ))}
      </div>
    </div>
  );
}
