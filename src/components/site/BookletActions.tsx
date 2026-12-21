"use client";
// بطاقتا القراءة والتحميل مع عدّاداتهما وتقييم النجوم، بلا تسجيل دخول
import { useEffect, useState } from "react";
import { BookOpen, Download, Star } from "lucide-react";

type Stat = { reads: number; downloads: number; avg: number; count: number; dist: number[] };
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
  const count = (action: "read" | "download") => post({ id, action }).then((r) => r && setS((p) => ({ ...r, dist: p?.dist ?? r.dist })));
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
        {s && s.count > 0 && (
          <div className="mt-4 border-t border-[#E2ECE6] pt-3 text-right">
            {[5, 4, 3, 2, 1].map((n) => {
              const c = s.dist?.[n - 1] ?? 0;
              const pct = Math.round((c / s.count) * 100);
              return (
                <div key={n} className="flex items-center gap-2 py-1">
                  <span className="w-[4.5rem] shrink-0 text-[13px] font-bold text-[#4A6158]">{num(c)} {c === 1 ? "تقييم" : "تقييمات"}</span>
                  <div className="relative h-5 flex-1 overflow-hidden rounded bg-[#ECEFEC]">
                    <div className="absolute inset-y-0 start-0 bg-[#F5A623]" style={{ width: `${pct}%` }} />
                    <span className="absolute inset-0 flex items-center justify-center text-[12px] font-extrabold text-[#14302A]">{num(pct)}٪</span>
                  </div>
                  <span className="inline-flex shrink-0">{[1, 2, 3, 4, 5].map((i) => <Star key={i} className={`h-3.5 w-3.5 ${n >= i ? "fill-[#F5A623] text-[#F5A623]" : "text-[#C9D6D0]"}`} />)}</span>
                </div>
              );
            })}
            <div className="mt-3 flex flex-col items-center border-t border-[#E2ECE6] pt-3">
              <div className="relative h-24 w-24">
                <svg viewBox="0 0 100 100" className="h-24 w-24 -rotate-90" aria-hidden>
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#ECEFEC" strokeWidth="9" />
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#F5A623" strokeWidth="9" strokeLinecap="round" strokeDasharray={`${(s.avg / 5) * 263.9} 263.9`} />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-[20px] font-extrabold text-[#14302A]">{num(Math.round((s.avg / 5) * 100))}٪</span>
              </div>
              <Stars avg={s.avg} count={0} />
              <p className="mt-1 text-[15px] font-extrabold text-[#14302A]">{avgAr(s.avg)} من ٥</p>
              <p className="text-[14px] font-bold text-[#4A6158]">{s.count === 1 ? "تقييم واحد" : `${num(s.count)} ${s.count <= 10 ? "تقييمات" : "تقييمًا"}`}</p>
            </div>
          </div>
        )}
        {msg && <p className="mt-1 text-[14px] font-bold text-[#168477]">{msg}</p>}
      </div>
    </>
  );
}
