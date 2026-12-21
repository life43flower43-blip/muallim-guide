// عرض ملزمة: عنوان ووصف وزر تحميل وقارئ معاينة أول ٣٠ صفحة قبل التحميل
import { Download, BookOpen } from "lucide-react";
import Link from "@/components/NoPrefetchLink";
import BookletReader from "@/components/site/BookletReader";
import { Crumbs } from "@/components/site/Blocks";

export default function BookletView({ id, title, desc, pages, related }: { id: string; title: string; desc: string; pages: number; related: { href: string; label: string } }) {
  const file = `/booklets/${id}-booklet.pdf`;
  return (
    <div id="top" className="mx-auto max-w-4xl">
      <Crumbs items={[{ href: "/learn/M3", label: "نظريات التعلم" }, { href: "/booklets", label: "الملازم" }, { label: title }]} />
      <h1 className="font-display text-[30px] font-extrabold leading-[1.4] text-[#14302A] sm:text-[36px]">{title}</h1>
      <p className="mt-3 text-[16.5px] leading-8 text-[#4A6158]">{desc}</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <a href="#read" className="flex items-center justify-between rounded-2xl border-2 border-[#168477] bg-white px-4 py-4 text-[17px] font-extrabold text-[#168477]">
          قراءة <span className="rounded-xl bg-[#C5E5DF] p-2"><BookOpen className="h-6 w-6" /></span>
        </a>
        <a href={file} download className="flex items-center justify-between rounded-2xl border-2 border-[#168477] bg-white px-4 py-4 text-[17px] font-extrabold text-[#168477]">
          تحميل <span className="rounded-xl bg-[#C5E5DF] p-2"><Download className="h-6 w-6" /></span>
        </a>
      </div>
      <h2 id="read" className="mt-9 scroll-mt-20 font-display text-[22px] font-extrabold text-[#14302A]">اقرأ أول ٣٠ صفحة</h2>
      <BookletReader id={id} title={title} pages={pages} />
      <a href={file} download className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#168477] px-6 py-3 text-[16px] font-extrabold text-white hover:bg-[#136F5C]">
        <Download className="h-5 w-5" /> تحميل الملزمة كاملة ({pages} صفحة)
      </a>
      <p className="mt-6 text-[15px] leading-8 text-[#4A6158]">للشرح المختصر اقرأ مقال <Link href={related.href} className="font-bold text-[#168477] hover:underline">{related.label}</Link>.</p>
    </div>
  );
}
