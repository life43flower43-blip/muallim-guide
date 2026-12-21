"use client";
// أزرار القراءة والتحميل والتقييم؛ وصفحات المعاينة الثلاثون لا تظهر إلا بعد النقر على «قراءة»
import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import BookletActions from "@/components/site/BookletActions";
import BookletReader from "@/components/site/BookletReader";

export default function BookletBody({ id, title, pages, file, children }: { id: string; title: string; pages: number; file: string; children?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => { if (location.hash === "#read") setOpen(true); }, 0);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (open) document.getElementById("read")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [open]);
  const pg = String(pages).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
  return (
    <>
      <BookletActions id={id} file={file} onRead={() => setOpen(true)} />
      {children}
      {open && (
        <section id="read" className="scroll-mt-20">
          <h2 className="mt-9 font-display text-[22px] font-extrabold text-[#14302A]">اقرأ أول ٣٠ صفحة</h2>
          <BookletReader id={id} title={title} pages={pages} />
          <a href={file} download className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#168477] px-6 py-3 text-[16px] font-extrabold text-white hover:bg-[#136F5C]">
            <Download className="h-5 w-5" /> تحميل الملزمة كاملة ({pg} صفحة)
          </a>
        </section>
      )}
    </>
  );
}
