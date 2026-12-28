"use client";
// لوحة صاحبة الموقع: السعر، ملف الكتاب، الطلبات، ومن يملك الكتاب
import { useCallback, useEffect, useState } from "react";
import AuthPanel from "@/components/app/AuthPanel";

type Who = { userId: string; name: string; email: string; at: string; note?: string; source?: string };
type Data = { book: { open: boolean; price: string; payNote: string; fileAt: string | null } | null; orders: Who[]; owned: Who[] };

const field = "mt-1 w-full rounded-[14px] border border-[#D6E6DE] bg-white px-4 py-3 text-base outline-none focus:border-[#168477]";
const btn = "min-h-[48px] w-full rounded-[16px] bg-[#168477] px-4 font-bold text-white disabled:opacity-60";
const box = "mt-5 rounded-2xl border border-[#E2ECE6] bg-white p-4";

export default function BookManage({ id }: { id: string }) {
  const [d, setD] = useState<Data | null>(null);
  const [state, setState] = useState<"load" | "ok" | "no" | "off">("load");
  const [open, setOpen] = useState(false);
  const [price, setPrice] = useState("");
  const [pay, setPay] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async (fill: boolean) => {
    const r = await fetch(`/api/books/manage?book=${id}`, { cache: "no-store" }).catch(() => null);
    if (!r) return setState("off");
    if (r.status === 401) return setState("no");
    if (!r.ok) return setState("off");
    const j = (await r.json()) as Data;
    setD(j);
    setState("ok");
    if (fill) { setOpen(!!j.book?.open); setPrice(j.book?.price ?? ""); setPay(j.book?.payNote ?? ""); }
  }, [id]);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { void load(true); }, [load]);

  const send = async (body: Record<string, unknown>, done: string) => {
    setBusy(true);
    setMsg("");
    const r = await fetch("/api/books/manage", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ book: id, ...body }) }).catch(() => null);
    const j = await r?.json().catch(() => null);
    setMsg(r?.ok ? done : j?.error ?? "تعذر الاتصال، حاولي مرة أخرى");
    setBusy(false);
    if (r?.ok) await load(false);
  };

  if (state === "load") return <p className="mt-4">لحظة...</p>;
  if (state === "off") return <button type="button" className={`${btn} mt-4`} onClick={() => load(true)}>تعذر الاتصال، حاولي مرة أخرى</button>;
  if (state === "no")
    return (
      <div className={box}>
        <p className="mb-3 leading-7 text-[#14302A]">هذه الصفحة لصاحبة الموقع. ادخلي بحساب بريد الموقع.</p>
        <AuthPanel initialMode="login" next="/books/manage" />
      </div>
    );
  return (
    <>
      {msg && <p role="status" className="sticky top-16 z-10 mt-4 rounded-xl bg-[#C5E5DF] p-3 font-bold text-[#14302A]">{msg}</p>}
      <section className={box}>
        <h2 className="text-[18px] font-extrabold text-[#14302A]">طلبات تنتظرك ({d!.orders.length})</h2>
        {d!.orders.map((o) => (
          <div key={o.userId} className="mt-3 border-t border-[#E2ECE6] pt-3">
            <p className="font-bold text-[#14302A]">{o.name}</p>
            <p dir="ltr" className="text-right text-[14px]">{o.email}</p>
            <p className="mt-1 leading-7">دفع باسم: {o.note || "لم يكتب"}</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button type="button" disabled={busy} className={btn} onClick={() => send({ action: "approve", userId: o.userId }, `فُتح الكتاب لـ ${o.name}`)}>وصل الدفع</button>
              <button type="button" disabled={busy} className="min-h-[48px] rounded-[16px] border border-[#D6E6DE] font-bold text-[#8A1F1F]" onClick={() => send({ action: "refuse", userId: o.userId }, "سُجل أن الدفع لم يصل")}>لم يصل</button>
            </div>
          </div>
        ))}
      </section>

      <section className={box}>
        <h2 className="text-[18px] font-extrabold text-[#14302A]">البيع</h2>
        <label className="mt-3 block font-bold">السعر<input className={field} value={price} onChange={(e) => setPrice(e.target.value)} maxLength={60} /></label>
        <label className="mt-3 block font-bold">طريقة الدفع كما يراها المشتري<textarea className={field} rows={4} value={pay} onChange={(e) => setPay(e.target.value)} maxLength={1200} /></label>
        <label className="mt-3 flex items-center gap-3 font-bold"><input type="checkbox" className="h-6 w-6 accent-[#168477]" checked={open} onChange={(e) => setOpen(e.target.checked)} />الشراء مفتوح</label>
        <button type="button" disabled={busy} className={`${btn} mt-4`} onClick={() => send({ action: "settings", open, price, payNote: pay }, "حُفظ")}>احفظي</button>
      </section>

      <section className={box}>
        <h2 className="text-[18px] font-extrabold text-[#14302A]">ملف الكتاب</h2>
        <p className="mt-1 leading-7">{d!.book?.fileAt ? `مرفوع منذ ${new Date(d!.book.fileAt).toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" })}` : "لم يُرفع بعد"}</p>
        <label className={`${btn} mt-3 flex cursor-pointer items-center justify-center`}>
          {d!.book?.fileAt ? "ارفعي نسخة أحدث" : "ارفعي الملف"}
          <input type="file" accept=".html,text/html" className="sr-only" disabled={busy} onChange={async (e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) await send({ action: "file", content: await f.text() }, "رُفع الكتاب"); }} />
        </label>
        {d!.book?.fileAt && <a href={`/api/books/read?book=${id}`} className="mt-3 block text-center font-bold text-[#168477] underline">افتحي الكتاب كما يراه المشتري</a>}
      </section>

      <section className={box}>
        <h2 className="text-[18px] font-extrabold text-[#14302A]">أهدي الكتاب</h2>
        <label className="mt-2 block font-bold">بريد حسابه في الموقع<input className={field} type="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <button type="button" disabled={busy || !email.includes("@")} className={`${btn} mt-3`} onClick={() => send({ action: "gift", email }, "صار الكتاب عنده")}>أهدي</button>
      </section>

      <section className={box}>
        <h2 className="text-[18px] font-extrabold text-[#14302A]">يملكون الكتاب ({d!.owned.length})</h2>
        {d!.owned.map((o) => (
          <div key={o.userId} className="mt-3 flex items-center justify-between gap-3 border-t border-[#E2ECE6] pt-3">
            <div className="min-w-0"><p className="font-bold">{o.name}</p><p dir="ltr" className="truncate text-right text-[14px]">{o.email}</p></div>
            <button type="button" disabled={busy} className="shrink-0 px-2 py-2 font-bold text-[#8A1F1F]" onClick={() => { if (confirm(`سحب الكتاب من ${o.name}؟`)) void send({ action: "remove", userId: o.userId }, "سُحب الكتاب"); }}>سحب</button>
          </div>
        ))}
      </section>
    </>
  );
}
