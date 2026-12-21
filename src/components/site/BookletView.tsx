// عرض ملزمة: عنوان ووصف وزر تحميل وقارئ معاينة أول ٣٠ صفحة قبل التحميل
import { Download } from "lucide-react";
import Link from "@/components/NoPrefetchLink";
import BookletActions from "@/components/site/BookletActions";
import BookletReader from "@/components/site/BookletReader";
import { Crumbs } from "@/components/site/Blocks";

export default function BookletView({ id, title, desc, pages, related }: { id: string; title: string; desc: string; pages: number; related: { href: string; label: string } }) {
  const file = `/booklets/${id}-booklet.pdf`;
  return (
    <div id="top" className="mx-auto max-w-4xl pb-24 md:pb-0">
      <Crumbs items={[{ href: "/learn/M3", label: "نظريات التعلم" }, { href: "/booklets", label: "الملازم" }, { label: title }]} />
      <div className="mt-2 flex flex-col items-center text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/booklets/preview/${id}-01.webp`} alt={title} width={600} height={800} className="w-56 rounded-xl border border-[#E2ECE6] shadow-sm sm:w-64" />
        <h1 className="mt-4 font-display text-[28px] font-extrabold leading-[1.4] text-[#14302A] sm:text-[34px]">{title}</h1>
        <p className="mt-2 text-[16px] leading-8 text-[#4A6158]">{desc}</p>
      </div>
      <BookletActions id={id} file={file} />
      <h2 id="read" className="mt-9 scroll-mt-20 font-display text-[22px] font-extrabold text-[#14302A]">اقرأ أول ٣٠ صفحة</h2>
      <BookletReader id={id} title={title} pages={pages} />
      <a href={file} download className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#168477] px-6 py-3 text-[16px] font-extrabold text-white hover:bg-[#136F5C]">
        <Download className="h-5 w-5" /> تحميل الملزمة كاملة ({String(pages).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)])} صفحة)
      </a>
      <p className="mt-6 text-[15px] leading-8 text-[#4A6158]">للشرح المختصر اقرأ مقال <Link href={related.href} className="font-bold text-[#168477] hover:underline">{related.label}</Link>.</p>
    </div>
  );
}
