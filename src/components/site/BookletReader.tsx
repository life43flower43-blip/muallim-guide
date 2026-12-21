"use client";
// قارئ معاينة: شريط علوي (رقم الصفحة وتكبير وعودة) وصفحات أول ٣٠ تُقرأ بالتمرير العمودي
import { useState } from "react";
import { ChevronRight } from "lucide-react";

const N = 30;
const num = (n: number) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
const ZOOMS = [{ v: 100, l: "تكبير" }, { v: 125, l: "١٢٥٪" }, { v: 150, l: "١٥٠٪" }, { v: 200, l: "٢٠٠٪" }];

export default function BookletReader({ id, title, pages }: { id: string; title: string; pages: number }) {
  const [z, setZ] = useState(100);
  const src = (n: number) => `/booklets/preview/${id}-${String(n).padStart(2, "0")}.webp`;
  const jump = (n: number) => document.getElementById(`${id}-p${n}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const sel = "h-11 rounded-xl border border-[#168477] bg-white px-3 text-[15px] font-bold text-[#14302A]";
  return (
    <div className="mt-4 rounded-2xl border border-[#E2ECE6] bg-white">
      <div className="sticky top-0 z-10 flex items-center gap-2 rounded-t-2xl border-b border-[#E2ECE6] bg-white p-3">
        <select aria-label="رقم الصفحة" defaultValue={1} onChange={(e) => jump(Number(e.target.value))} className={sel}>
          {Array.from({ length: N }, (_, i) => <option key={i} value={i + 1}>{num(i + 1)}</option>)}
        </select>
        <select aria-label="تكبير" value={z} onChange={(e) => setZ(Number(e.target.value))} className={sel}>
          {ZOOMS.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
        </select>
        <a href="#top" className="mr-auto inline-flex h-11 items-center gap-1 rounded-xl border border-[#168477] px-4 text-[15px] font-bold text-[#168477]">عودة <ChevronRight className="h-4 w-4 rotate-180" /></a>
      </div>
      <div className="max-h-[80vh] overflow-auto p-3 sm:p-4">
        <div className="mx-auto space-y-4" style={{ width: `${z}%`, maxWidth: z === 100 ? "36rem" : undefined }}>
          {Array.from({ length: N }, (_, i) => (
            <div key={i} id={`${id}-p${i + 1}`} className="scroll-mt-2">
              <div className="mx-auto mb-1 w-fit rounded-lg bg-[#C5E5DF] px-4 py-1 text-[14px] font-bold text-[#14302A]">صفحة {num(i + 1)}</div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src(i + 1)} alt={`${title}: صفحة ${num(i + 1)} من ${num(pages)}`} width={827} height={1169} loading={i < 2 ? "eager" : "lazy"} className="w-full rounded-lg border border-[#E2ECE6]" />
            </div>
          ))}
        </div>
      </div>
      <p className="border-t border-[#E2ECE6] p-3 text-center text-[14px] font-bold text-[#4A6158]">هذه معاينة أول {num(N)} صفحة من {num(pages)}. حمّلي الملزمة لقراءتها كاملة.</p>
    </div>
  );
}
