// عرض ملزمة: عنوان ووصف وزر تحميل وقارئ معاينة أول ٣٠ صفحة قبل التحميل
import { Download } from "lucide-react";
import Link from "@/components/NoPrefetchLink";
import BookletReader from "@/components/site/BookletReader";
import { Crumbs } from "@/components/site/Blocks";

export default function BookletView({ id, title, desc, pages, related }: { id: string; title: string; desc: string; pages: number; related: { href: string; label: string } }) {
  const file = `/booklets/${id}-booklet.pdf`;
  return (
    <div className="mx-auto max-w-4xl">
      <Crumbs items={[{ href: "/learn/M3", label: "نظريات التعلم" }, { href: "/booklets", label: "الملازم" }, { label: title }]} />
      <h1 className="font-display text-[30px] font-extrabold leading-[1.4] text-[#14302A] sm:text-[36px]">{title}</h1>
      <p className="mt-3 text-[16.5px] leading-8 text-[#4A6158]">{desc}</p>
      <a href={file} download className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#168477] px-6 py-3 text-[16px] font-extrabold text-white hover:bg-[#136F5C]">
        <Download className="h-5 w-5" /> تحميل الملزمة
      </a>
      <h2 className="mt-9 font-display text-[22px] font-extrabold text-[#14302A]">اقرأ أول ٣٠ صفحة</h2>
      <BookletReader id={id} title={title} pages={pages} />
      <a href={file} download className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#168477] px-6 py-3 text-[16px] font-extrabold text-white hover:bg-[#136F5C]">
        <Download className="h-5 w-5" /> تحميل الملزمة كاملة ({pages} صفحة)
      </a>
      <p className="mt-6 text-[15px] leading-8 text-[#4A6158]">للشرح المختصر اقرأ مقال <Link href={related.href} className="font-bold text-[#168477] hover:underline">{related.label}</Link>.</p>
    </div>
  );
}
