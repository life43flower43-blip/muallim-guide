"use client";
// أزرار الكتاب: التجربة للجميع بلا حساب، والدخول لمن يريد الشراء فقط
import { useCallback, useEffect, useState } from "react";
import AuthPanel from "@/components/app/AuthPanel";

type Me = { signedIn: boolean; has: boolean; owner: boolean; open: boolean; price: string; payNote: string; order: "pending" | "done" | "refused" | null };

const main = "flex min-h-[52px] w-full items-center justify-center rounded-[18px] bg-[#168477] px-5 text-[17px] font-bold text-white disabled:opacity-60";
const second = "flex min-h-[52px] w-full items-center justify-center rounded-[18px] border-2 border-[#168477] bg-white px-5 text-[17px] font-bold text-[#168477]";

export default function BookShop({ id }: { id: string }) {
  const [me, setMe] = useState<Me | null>(null);
  const [failed, setFailed] = useState(false);
  const [buying, setBuying] = useState(false);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(
    () =>
      fetch(`/api/books/me?book=${id}`, { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((j) => { setMe(j); setFailed(false); })
        .catch(() => setFailed(true)),
    [id]
  );
  useEffect(() => {
    void load();
    // من زر «احصل على الكتاب» داخل التجربة، أو بعد الدخول: يُفتح الشراء مباشرة
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (location.hash === "#buy" || new URLSearchParams(location.search).get("login") === "success") setBuying(true);
  }, [load]);

  const order = async () => {
    setBusy(true);
    setError("");
    const r = await fetch("/api/books/order", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ book: id, note }) }).catch(() => null);
    const j = await r?.json().catch(() => null);
    setBusy(false);
    if (!r?.ok) return setError(j?.error ?? "تعذر الاتصال، حاول مرة أخرى");
    await load();
  };

  return (
    <div id="buy" className="mt-5 space-y-3">
      {me?.has ? (
        <a href={`/api/books/read?book=${id}`} className={main}>افتح كتابك</a>
      ) : (
        <>
          <a href={`/books/${id}/sample.html`} className={main}>جرّب ثلاثة دروس مجانًا</a>
          {me?.open && !buying && !me.order && (
            <button type="button" onClick={() => setBuying(true)} className={second}>اشترِ الكتاب، {me.price}</button>
          )}
        </>
      )}
      {me?.owner && <a href="/books/manage" className="block text-center font-bold text-[#168477] underline">إدارة الكتاب</a>}
      {failed && <button type="button" onClick={load} className="w-full rounded-xl bg-[#FDECEC] p-3 text-[15px] text-[#8A1F1F]">تعذر الاتصال. اضغط للمحاولة مرة أخرى.</button>}

      {me && !me.has && me.open && (buying || me.order) && (
        <section className="rounded-2xl border border-[#C5E5DF] bg-white p-4">
          {!me.signedIn ? (
            <>
              <h2 className="mb-3 text-[18px] font-extrabold text-[#14302A]">ادخل ليُحفظ الكتاب باسمك</h2>
              <AuthPanel next={`/books/${id}`} />
            </>
          ) : me.order === "pending" ? (
            <>
              <h2 className="text-[18px] font-extrabold text-[#14302A]">وصل طلبك</h2>
              <p className="mt-1 leading-7 text-[#14302A]">يُفتح الكتاب هنا بعد تأكيد الدفع.</p>
              <p className="mt-3 whitespace-pre-line rounded-xl bg-[#F6FAF8] p-3 leading-7 text-[#14302A]">{me.payNote}</p>
              <button type="button" onClick={load} className="mt-3 w-full py-2 font-bold text-[#168477] underline">هل فُتح؟</button>
            </>
          ) : (
            <>
              <h2 className="text-[18px] font-extrabold text-[#14302A]">{me.order === "refused" ? "لم يتأكد الدفع بعد" : `السعر: ${me.price}`}</h2>
              <p className="mt-2 whitespace-pre-line rounded-xl bg-[#F6FAF8] p-3 leading-7 text-[#14302A]">{me.payNote}</p>
              <label className="mt-3 block font-bold text-[#14302A]" htmlFor="book-note">بأي اسم دفعت؟</label>
              <input id="book-note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={300} className="mt-1 min-h-[48px] w-full rounded-[14px] border border-[#D6E6DE] px-4 text-base outline-none focus:border-[#168477]" />
              {error && <p role="alert" className="mt-2 font-bold text-red-600">{error}</p>}
              <button type="button" onClick={order} disabled={busy || note.trim().length < 2} className={`${main} mt-3`}>{busy ? "لحظة..." : "دفعت، أرسل طلبي"}</button>
            </>
          )}
        </section>
      )}
    </div>
  );
}
