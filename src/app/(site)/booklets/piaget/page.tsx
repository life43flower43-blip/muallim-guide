// صفحة ملزمة نظرية بياجيه: عنوان ووصف وزر تحميل وعرض الملف داخل الصفحة
import type { Metadata } from "next";
import { Download } from "lucide-react";
import { withOg } from "@/lib/og";
import { SITE_URL } from "@/lib/public-bank";
import { Crumbs } from "@/components/site/Blocks";
import Link from "@/components/NoPrefetchLink";

const FILE = "/booklets/piaget-booklet.pdf";

export const metadata: Metadata = withOg({
  title: "ملزمة نظرية بياجيه | تربوي",
  description: "ملزمة PDF مجانية عن نظرية النمو المعرفي لجان بياجيه: البنائية، والتمثل والمواءمة، والمراحل الأربع، وأسئلة مراجعة بمفتاح إجابات.",
  alternates: { canonical: `${SITE_URL}/booklets/piaget` },
});

export default function PiagetBooklet() {
  return (
    <div className="mx-auto max-w-4xl">
      <Crumbs items={[{ href: "/learn/M3", label: "نظريات التعلم" }, { href: "/booklets", label: "الملازم" }, { label: "ملزمة نظرية بياجيه" }]} />
      <h1 className="font-display text-[30px] font-extrabold leading-[1.4] text-[#14302A] sm:text-[36px]">ملزمة نظرية بياجيه</h1>
      <p className="mt-3 text-[16.5px] leading-8 text-[#4A6158]">
        ملزمة من ١٣٦ صفحة تشرح نظرية النمو المعرفي: البنائية، والتمثل والمواءمة، والمراحل الأربع بأمثلة من البيت والصف.
        في آخرها ٦٧ سؤال مراجعة بمفتاح إجاباتها، تفيد في الاختبارات الجامعية واختبارات التوظيف.
      </p>
      <a href={FILE} download className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#168477] px-6 py-3 text-[16px] font-extrabold text-white hover:bg-[#136F5C]">
        <Download className="h-5 w-5" /> تحميل الملزمة
      </a>
      <object data={FILE} type="application/pdf" className="mt-6 hidden h-[80vh] w-full rounded-2xl border border-[#E2ECE6] sm:block" aria-label="ملزمة نظرية بياجيه">
        <a href={FILE} className="font-bold text-[#168477]">افتح الملزمة</a>
      </object>
      <p className="mt-6 text-[15px] leading-8 text-[#4A6158]">
        للشرح المختصر اقرأ مقال <Link href="/articles/piaget-stages" className="font-bold text-[#168477] hover:underline">مراحل بياجيه الأربع</Link>.
      </p>
    </div>
  );
}
