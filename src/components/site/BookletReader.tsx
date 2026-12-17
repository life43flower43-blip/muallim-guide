"use client";
// قارئ معاينة: يتصفح القارئ أول ٣٠ صفحة بالأسهم أو بمفاتيح الأسهم قبل أن يقرر التحميل
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const N = 30;
const num = (n: number) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

export default function BookletReader({ id, title, pages }: { id: string; title: string; pages: number }) {
  const [p, setP] = useState(1);
  const go = useCallback((d: number) => setP((x) => Math.min(N, Math.max(1, x + d))), []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "ArrowLeft") go(1); else if (e.key === "ArrowRight") go(-1); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [go]);
  const src = (n: number) => `/booklets/preview/${id}-${String(n).padStart(2, "0")}.webp`;
  return (
    <div className="mt-4 rounded-2xl border border-[#E2ECE6] bg-white p-3 sm:p-4">
      <div className="mx-auto max-w-xl">
        <img src={src(p)} alt={`${title}: صفحة ${num(p)} من ${num(pages)}`} width={827} height={1169} className="w-full rounded-lg border border-[#E2ECE6]" />
      </div>
      <link rel="preload" as="image" href={p < N ? src(p + 1) : src(p)} />
      <div className="mt-3 flex items-center justify-center gap-3">
        <button type="button" onClick={() => go(-1)} disabled={p === 1} aria-label="الصفحة السابقة" className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#168477] text-white disabled:opacity-30"><ChevronRight className="h-5 w-5" /></button>
        <span className="min-w-36 text-center text-[15px] font-bold text-[#14302A]">صفحة {num(p)} من {num(N)} (معاينة)</span>
        <button type="button" onClick={() => go(1)} disabled={p === N} aria-label="الصفحة التالية" className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#168477] text-white disabled:opacity-30"><ChevronLeft className="h-5 w-5" /></button>
      </div>
    </div>
  );
}
