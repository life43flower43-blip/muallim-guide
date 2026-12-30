// مقارنة أو موقف صفي داخل دليل الموضوع (كانا صفحتين قصيرتين مستقلتين)
import type { Comparison } from "@/lib/comparisons";
import type { Problem } from "@/lib/site-problems";

const P = "text-[17px] leading-[1.95] text-[#24403A]";
const H = "font-display text-[21px] font-extrabold leading-[1.6] text-[#14302A]";

function Lines({ text }: { text: string }) {
  const lines = text.split("\n").filter(Boolean);
  const isItem = (l: string) => /^(• |\d+\. )/.test(l);
  const blocks: { list: boolean; rows: string[] }[] = [];
  for (const l of lines) {
    const last = blocks[blocks.length - 1];
    if (last && last.list && isItem(l)) last.rows.push(l);
    else blocks.push({ list: isItem(l), rows: [l] });
  }
  return blocks.map((b, i) =>
    b.list ? (
      <ul key={i} className="list-disc space-y-2 ps-5 marker:text-[#168477]">
        {b.rows.map((l) => <li key={l} className={P}>{l.replace(/^(• |\d+\. )/, "")}</li>)}
      </ul>
    ) : <p key={i} className={P}>{b.rows[0]}</p>,
  );
}

export function FoldedComparison({ c }: { c: Comparison & { more: { h: string; p: string }[] } }) {
  return (
    <section id={c.slug} className="scroll-mt-20 space-y-4">
      <h2 className={H}>الفرق بين {c.a} و{c.b}</h2>
      <div className="overflow-x-auto rounded-xl border border-[#E2ECE6]">
        <table className="w-full table-fixed break-words text-start text-[14px] leading-6 sm:text-[15.5px] sm:leading-7 text-[#24403A]">
          <thead className="bg-[#EEF5F1] text-[#14302A]">
            <tr><td className="w-[24%] p-2 sm:p-3" /><th scope="col" className="p-2 text-start sm:p-3">{c.a}</th><th scope="col" className="p-2 text-start sm:p-3">{c.b}</th></tr>
          </thead>
          <tbody>
            {c.rows.map((r) => (
              <tr key={r.k} className="border-t border-[#EEF3F0] align-top">
                <th scope="row" className="p-2 text-start sm:p-3 font-bold">{r.k}</th><td className="p-2 sm:p-3">{r.a}</td><td className="p-2 sm:p-3">{r.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={P}>{c.tip}</p>
      {c.more.map((s) => (
        <div key={s.h} className="space-y-3">
          <h3 className="font-display text-[18px] font-extrabold leading-[1.6] text-[#24403A]">{s.h}</h3>
          <Lines text={s.p} />
        </div>
      ))}
    </section>
  );
}

const TONE = { poor: ["#C0392B", "#FDEDEB"], ok: ["#8A5A12", "#FFF6E5"], good: ["#1E7B4A", "#EAF6EF"] } as const;
const MARK = { poor: "✗", ok: "~", good: "✓" } as const;
const NAME = { poor: "تصرف يزيد المشكلة", ok: "تصرف مقبول", good: "تصرف ناجح" } as const;

export function FoldedProblem({ p }: { p: Problem }) {
  return (
    <section id={p.slug} className="scroll-mt-20 space-y-3">
      <h2 className={H}>{p.title}</h2>
      <p className={P}>{p.intro}</p>
      <p className={`${P} font-bold`}>{p.startText}</p>
      {p.options.map((o) => (
        <div key={o.text} className="rounded-xl p-4" style={{ background: TONE[o.rating][1] }}>
          <p className="font-bold leading-8" style={{ color: TONE[o.rating][0] }}><span role="img" aria-label={NAME[o.rating]}>{MARK[o.rating]}</span> «{o.text}»</p>
          <p className="mt-1 text-[16px] leading-8 text-[#24403A]">{[o.outcome, o.insight, o.risks].filter(Boolean).join(" ")}</p>
        </div>
      ))}
      <p className={P}>{p.end}</p>
    </section>
  );
}
