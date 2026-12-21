"use client";

// نتائج البحث تُحسب في المتصفح من ملف بيانات ثابت، فلا تحتاج الصفحة إلى خادم
import Link from "@/components/NoPrefetchLink";
import { useEffect, useState, useSyncExternalStore } from "react";
import { BookOpen, Newspaper, Layers, School, AlertTriangle, SearchX } from "lucide-react";

type Data = { a: [string, string, string, string, string][]; c: [string, string, string, string][]; p: [string, string, string, string][]; m: [string, string, number][]; x: [string, string, string, string][]; k: Record<string, [string, string]> };

const norm = (s: string) => s.replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").toLowerCase();
const ad = (n: number) => n.toLocaleString("ar-EG");
const noop = () => () => {};

function Group({ icon: Icon, title, count, color, children }: { icon: typeof Newspaper; title: string; count: number; color: string; children: React.ReactNode }) {
  return (
    <section className="mt-7">
      <h2 className="mb-3 flex items-center gap-2 font-display text-[19px] font-extrabold" style={{ color }}>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: `${color}18` }}><Icon className="h-5 w-5" /></span>
        {title}
        <span className="rounded-full px-2 text-[13px]" style={{ background: `${color}14` }}>{ad(count)}</span>
      </h2>
      {children}
    </section>
  );
}

const card = "block rounded-2xl border border-[#E2ECE6] bg-white p-4";

export default function SearchResults() {
  const q = useSyncExternalStore(noop, () => (new URLSearchParams(window.location.search).get("q") ?? "").trim().slice(0, 80), () => "");
  const [data, setData] = useState<Data | null>(null);
  useEffect(() => {
    if (q) fetch("/search-data.json").then((r) => r.json()).then(setData).catch(() => {});
  }, [q]);

  if (!q) return null;
  if (!data) return <p className="mt-6 text-center text-[15px] text-[#6B8077]">جارٍ البحث…</p>;

  const words = norm(q).split(/\s+/).filter((w) => w.length > 1);
  const has = (t: string) => words.length > 0 && words.every((w) => norm(t).includes(w));
  const arts = data.a.filter((a) => has(`${a[1]} ${a[2]}`));
  const probs = data.p.filter((p) => has(`${p[1]} ${p[3]}`));
  const others = (data.x ?? []).filter((x) => has(`${x[1]} ${x[2]}`));
  const myths = data.m.filter((m) => has(`${m[0]} ${m[1]}`));
  const concepts = data.c
    .map((c) => ({ c, s: words.every((w) => norm(c[2]).includes(w)) ? 2 : has(`${c[2]} ${c[3]}`) ? 1 : 0 }))
    .filter((x) => x.s)
    .sort((a, b) => b.s - a.s)
    .slice(0, 60)
    .map((x) => x.c);
  const total = others.length + arts.length + probs.length + myths.length + concepts.length;
  const byCourse = new Map<string, typeof concepts>();
  for (const c of concepts) byCourse.set(c[1], [...(byCourse.get(c[1]) ?? []), c]);
  const meta = (id: string) => data.k[id] ?? [id, "#136F5C"];

  return (
    <>
      <p className="mt-4 text-[15px] text-[#4A6158]">{total ? `وجدنا ${ad(total)} نتيجة عن «${q}»` : ""}</p>
      {total === 0 && (
        <div className="mt-6 rounded-2xl border border-[#E2ECE6] bg-white p-6 text-center">
          <SearchX className="mx-auto h-10 w-10 text-[#8AA095]" />
          <p className="mt-2 font-bold text-[#14302A]">لم نجد نتيجة بهذه الكلمات</p>
          <p className="mt-1 text-[14px] text-[#6B8077]">جرّب كلمة أقصر، أو مرادفًا، أو تصفح <Link prefetch={false} href="/glossary" className="font-bold text-[#136F5C]">معجم المصطلحات</Link>.</p>
        </div>
      )}
      {others.length > 0 && (
        <Group icon={BookOpen} title="ملازم ومواضيع ومقارنات" count={others.length} color="#168477">
          <div className="grid gap-3 sm:grid-cols-2">
            {others.map((x) => (
              <Link key={x[0]} href={x[0]} className={`${card} hover:border-[#168477]`}>
                <span className="text-[12px] font-bold text-[#168477]">{x[3]}</span>
                <span className="mt-1 block font-bold leading-7 text-[#14302A]">{x[1]}</span>
              </Link>
            ))}
          </div>
        </Group>
      )}
      {arts.length > 0 && (
        <Group icon={Newspaper} title="مقالات" count={arts.length} color="#B4532A">
          <div className="grid gap-3 sm:grid-cols-2">
            {arts.map((a) => (
              <Link key={a[0]} href={`/articles/${a[0]}`} className={`${card} hover:border-[#B4532A]`}>
                <span className="text-[12px] font-bold" style={{ color: meta(a[4])[1] }}>{a[3]}</span>
                <span className="mt-1 block font-bold leading-7 text-[#14302A]">{a[1]}</span>
              </Link>
            ))}
          </div>
        </Group>
      )}
      {probs.length > 0 && (
        <Group icon={School} title="مشكلات صفية" count={probs.length} color="#A0466B">
          <div className="grid gap-3 sm:grid-cols-2">
            {probs.map((p) => (
              <Link key={p[0]} href={`/classroom-problems/${p[0]}`} className={`${card} hover:border-[#A0466B]`}>
                <span className="text-[12px] font-bold text-[#A0466B]">{p[2]}</span>
                <span className="mt-1 block font-bold text-[#14302A]">{p[1]}</span>
              </Link>
            ))}
          </div>
        </Group>
      )}
      {myths.length > 0 && (
        <Group icon={AlertTriangle} title="مفاهيم خاطئة شائعة" count={myths.length} color="#7A4E9C">
          <div className="space-y-2">
            {myths.map((m) => (
              <Link key={m[0]} href="/misconceptions" className={`${card} hover:border-[#7A4E9C]`}>
                <span className="font-bold leading-7 text-[#14302A]">«{m[0]}»</span>
                <span className={`ms-2 rounded-full px-2 py-0.5 text-[11px] font-bold ${m[2] ? "bg-[#EAF6EF] text-[#1E7B4A]" : "bg-[#FDEDEB] text-[#C0392B]"}`}>{m[2] ? "صحيحة" : "خاطئة"}</span>
              </Link>
            ))}
          </div>
        </Group>
      )}
      {concepts.length > 0 && (
        <Group icon={Layers} title="مفاهيم من المحاور" count={concepts.length} color="#1F6FA8">
          <div className="space-y-5">
            {[...byCourse.entries()].map(([cid, list]) => (
              <div key={cid}>
                <p className="mb-2 flex items-center gap-2 text-[14px] font-extrabold" style={{ color: meta(cid)[1] }}>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: meta(cid)[1] }} />
                  {meta(cid)[0]}
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {list.map((c) => (
                    <Link key={c[0]} href={`/learn/${c[1]}/${c[0]}`} className={`${card} font-bold leading-7 text-[#14302A]`} style={{ borderInlineStartWidth: 4, borderInlineStartColor: meta(cid)[1] }}>{c[2]}</Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Group>
      )}
    </>
  );
}
