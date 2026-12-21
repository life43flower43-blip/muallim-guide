"use client";
// بطاقتا القراءة والتحميل مع عدّاداتهما وتقييم النجوم، بلا تسجيل دخول
import { useEffect, useState } from "react";
import { BookOpen, Download, Star } from "lucide-react";

type Stat = { reads: number; downloads: number; avg: number; count: number };
const num = (n: number) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
const post = (body: object): Promise<Stat | null> =>
  fetch("/api/booklets", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
    .then((r) => (r.ok ? r.json() : null)).catch(() => null);

const avgAr = (a: number) => String(a).replace(".", "٫").replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

export function useBookletStat(id: string) {
  const [s, setS] = useState<Stat | null>(null);
  useEffect(() => {
    fetch("/api/booklets").then((r) => r.json()).then((a) => setS(a[id] ?? null)).catch(() => {});
  }, [id]);
  return [s, setS] as const;
}

export function Stars({ avg, count }: { avg: number; count: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-[14px] font-bold text-[#4A6158]" dir="rtl">
      <span className="inline-flex">{[1, 2, 3, 4, 5].map((i) => <Star key={i} className={`h-4 w-4 ${avg >= i - 0.25 ? "fill-[#F5A623] text-[#F5A623]" : "text-[#C9D6D0]"}`} />)}</span>
      {count ? `(${num(count)})` : null}
    </span>
  );
}

export function BookletMini({ id }: { id: string }) {
  const [s] = useBookletStat(id);
  return <div className="flex justify-center"><Stars avg={s?.avg ?? 0} count={s?.count ?? 0} /></div>;
}

export default function BookletActions({ id, file, onRead }: { id: string; file: string; onRead?: () => void }) {
  const [s, setS] = useBookletStat(id);
  const [mine, setMine] = useState(0);
  useEffect(() => { const t = setTimeout(() => { try { setMine(Number(localStorage.getItem(`bk-rate-${id}`)) || 0); } catch {} }, 0); return () => clearTimeout(t); }, [id]);
  const [hover, setHover] = useState(0);
  const [msg, setMsg] = useState("");
  const count = (action: "read" | "download") => post({ id, action }).then((r) => r && setS(r));
  const rate = async (n: number) => {
    setMine(n);
    try { localStorage.setItem(`bk-rate-${id}`, String(n)); } catch {}
    const r = await post({ id, action: "rate", stars: n });
    if (r) { setS(r); setMsg("شكرًا لتقييمك"); } else setMsg("تعذر حفظ التقييم، حاولي لاحقًا");
  };
  const card = "flex items-center justify-between rounded-2xl border-2 border-[#168477] bg-white px-4 py-3 text-right text-[#168477]";
  return (
    <>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <a href="#read" onClick={(e) => { e.preventDefault(); count("read"); onRead?.(); }} className={card}>
          <span><span className="block text-[17px] font-extrabold">قراءة</span><span className="block text-[13px] font-bold text-[#4A6158]">{num(s?.reads ?? 0)} قراءة</span></span>
          <span className="rounded-xl bg-[#C5E5DF] p-2"><BookOpen className="h-6 w-6" /></span>
        </a>
        <a href={file} download onClick={() => { count("download"); }} className={card}>
          <span><span className="block text-[17px] font-extrabold">تحميل</span><span className="block text-[13px] font-bold text-[#4A6158]">{num(s?.downloads ?? 0)} تحميل</span></span>
          <span className="rounded-xl bg-[#C5E5DF] p-2"><Download className="h-6 w-6" /></span>
        </a>
      </div>
      <div className="mt-4 rounded-2xl border border-[#E2ECE6] bg-white p-4 text-center">
        <p className="text-[16px] font-extrabold text-[#14302A]">قيّم الملزمة</p>
        <div className="mt-2 flex justify-center gap-1" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((i) => (
            <button key={i} type="button" aria-label={`${num(i)} نجوم`} onMouseEnter={() => setHover(i)} onClick={() => rate(i)} className="p-1">
              <Star className={`h-9 w-9 ${(hover || mine) >= i ? "fill-[#F5A623] text-[#F5A623]" : "text-[#9DB0A8]"}`} />
            </button>
          ))}
        </div>
        {s && s.count > 0 && <p className="mt-1 text-[14px] font-bold text-[#4A6158]">{avgAr(s.avg)} من ٥ ({s.count === 1 ? "تقييم واحد" : `${num(s.count)} ${s.count <= 10 ? "تقييمات" : "تقييمًا"}`})</p>}
        {msg && <p className="mt-1 text-[14px] font-bold text-[#168477]">{msg}</p>}
      </div>
    </>
  );
}
