// صفحة الكتاب التفاعلي: غلاف، ثلاثة دروس مجانية، ثم الدخول والشراء
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/public-bank";
import { Crumbs } from "@/components/site/Blocks";
import BookShop from "@/components/books/BookShop";

export const metadata: Metadata = {
  title: "الأفعال المركبة: كتاب تفاعلي | تربوي",
  description: "كتاب تفاعلي بالعربية للأفعال المركبة في الإنجليزية: ٥٥٦ فعلًا و١٩ قصة وصور متحركة، وثلاثة دروس مجانية للتجربة.",
  alternates: { canonical: `${SITE_URL}/books/phrasal-verbs` },
  // تُفتح لمحركات البحث يوم الإطلاق
  robots: { index: false, follow: false },
};

const INSIDE = [
  ["١٩ قصة", "كل فعل يحدث أمامك داخل قصة قصيرة، وأنت تختار الطريق."],
  ["٥٥٦ فعلًا", "في ستة مستويات، بالمعنى والمثال وصيغة الماضي."],
  ["صور تتحرك", "ترى الفعل نفسه، فتتذكره دون ترجمة."],
  ["مراجعة يومية", "يعيد لك الكتاب ما أوشكت أن تنساه."],
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl">
      <Crumbs items={[{ label: "الأفعال المركبة" }]} />
      <div className="grid items-start gap-6 sm:grid-cols-[260px_1fr] sm:gap-9">
        <div className="mx-auto w-52 overflow-hidden rounded-2xl border border-[#E2ECE6] shadow-sm sm:w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/book-img/huda.webp" alt="غلاف الكتاب: هدى في القطار" className="aspect-[3/4] w-full object-cover object-[16%_50%]" />
        </div>
        <div>
          <h1 className="font-display text-[24px] font-extrabold leading-[1.4] text-[#14302A] sm:text-[30px]">الأفعال المركبة، من قصة إلى قصة</h1>
          <p className="mt-1 text-[15px] text-[#14302A]">غادة جابر دياب عويضة</p>
          <BookShop id="phrasal-verbs" />
          <dl className="mt-7 divide-y divide-[#E2ECE6] border-y border-[#E2ECE6]">
            {INSIDE.map(([t, d]) => (
              <div key={t} className="grid grid-cols-[104px_1fr] gap-3 py-3 leading-7">
                <dt className="font-bold text-[#168477]">{t}</dt>
                <dd className="text-[#14302A]">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
