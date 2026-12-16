// موقف صفي: التصرف الشائع (التقليدي) وأثره، والتصرف المتقدم ولماذا ينجح
import type { Metadata } from "next";
import { withOg } from "@/lib/og";
import Link from "@/components/NoPrefetchLink";
import { notFound } from "next/navigation";
import { AlertTriangle, CheckCircle2, CircleDot, Smartphone } from "lucide-react";
import { SITE_URL, publicBank } from "@/lib/public-bank";
import { PROBLEMS, problemBySlug, type ProblemOption } from "@/lib/site-problems";
import { Crumbs, ShareRow, WithSidebar } from "@/components/site/Blocks";
import AdSlot from "@/components/site/AdSlot";

export const dynamicParams = false;
export function generateStaticParams() {
  return PROBLEMS.map((s) => ({ id: s.slug }));
}
const find = (id: string) => problemBySlug(id);

export async function generateMetadata(args: Parameters<typeof _gm>[0]): Promise<Metadata> {
  return withOg(await _gm(args));
}

async function _gm({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const s = find((await params).id);
  if (!s) return {};
  return {
    title: `${s.title}: كيف يتصرف المعلم؟ | تربوي`,
    description: s.intro.slice(0, 150),
    alternates: { canonical: `${SITE_URL}/classroom-problems/${s.slug}` },
  };
}

const GROUPS: { r: ProblemOption["rating"]; title: string; sub: string; color: string; bg: string; Icon: typeof CheckCircle2 }[] = [
  { r: "poor", title: "التصرف التقليدي الشائع", sub: "ما يفعله كثيرون، وماذا يحدث بعده", color: "#C0392B", bg: "#FDEDEB", Icon: AlertTriangle },
  { r: "ok", title: "تصرف مقبول", sub: "يحل جزءًا من المشكلة", color: "#B7791F", bg: "#FFF6E5", Icon: CircleDot },
  { r: "good", title: "التصرف المتقدم", sub: "ما يفعله المعلم المتمكن، ولماذا ينجح", color: "#1E7B4A", bg: "#EAF6EF", Icon: CheckCircle2 },
];

function Option({ o, color }: { o: ProblemOption; color: string }) {
  return (
    <div className="rounded-xl bg-white p-4">
      <p className="font-bold leading-7" style={{ color }}>«{o.text}»</p>
      <p className="mt-2 text-[15px] leading-7 text-[#24403A]"><b>ماذا حدث: </b>{o.outcome}</p>
      {o.insight && <p className="mt-2 text-[15px] leading-7 text-[#3A5249]"><b>التحليل: </b>{o.insight}</p>}
      {o.risks && <p className="mt-2 text-[14px] leading-7 text-[#6B5A3A]">{o.risks}</p>}
    </div>
  );
}

export default async function Problem({ params }: { params: Promise<{ id: string }> }) {
  const s = find((await params).id);
  if (!s) notFound();
  const concepts = s.conceptIds.map((id) => publicBank().concepts.find((c) => c.id === id)).filter(Boolean);
  const others = PROBLEMS.filter((x) => x.id !== s.id && x.kind === s.kind).slice(0, 4);
  return (
    <WithSidebar>
      <Crumbs items={[{ href: "/classroom-problems", label: "مشكلات صفية" }, { label: s.title }]} />
      <article className="overflow-hidden rounded-2xl border border-[#E2ECE6] bg-white">
        <header className="border-b border-[#E2ECE6] p-5 sm:p-7">
          <h1 className="font-display text-[26px] font-extrabold leading-[1.5] text-[#14302A] sm:text-[34px]">{s.title}</h1>
          <p className="mt-2 text-[14px] text-[#6B8077]">{s.stage}</p>
        </header>
        <div className="space-y-6 p-5 sm:p-7">
          <section>
            <h2 className="font-display text-[19px] font-extrabold">الموقف</h2>
            <p className="mt-2 text-[17px] leading-9 text-[#24403A]">{s.intro}</p>
            <p className="mt-3 rounded-xl border-s-4 border-[#B4532A] bg-[#FBF1EC] p-4 font-bold leading-8 text-[#5A2A14]">{s.startText}</p>
          </section>

          <AdSlot />

          {GROUPS.map((g) => {
            const opts = s.options.filter((o) => o.rating === g.r);
            if (!opts.length) return null;
            return (
              <section key={g.r} className="rounded-2xl p-4" style={{ background: g.bg }}>
                <h2 className="flex items-center gap-2 font-display text-[19px] font-extrabold" style={{ color: g.color }}><g.Icon className="h-5 w-5" />{g.title}</h2>
                <p className="mb-3 text-[13px] text-[#5B7268]">{g.sub}</p>
                <div className="space-y-3">{opts.map((o) => <Option key={o.text} o={o} color={g.color} />)}</div>
              </section>
            );
          })}

          <section className="rounded-2xl border border-[#E2ECE6] p-4">
            <h2 className="font-display text-[19px] font-extrabold">الخلاصة</h2>
            <p className="mt-2 leading-8 text-[#24403A]">{s.end}</p>
          </section>

          {concepts.length > 0 && (
            <section>
              <h2 className="mb-2 font-display text-[17px] font-extrabold">مفاهيم تفسر هذا الموقف</h2>
              <div className="flex flex-wrap gap-2">
                {concepts.map((c) => c && (
                  <Link key={c.id} href={`/learn/${c.courseId}/${c.id}`} className="rounded-full bg-[#EEF5F1] px-3 py-1.5 text-[14px] font-bold text-[#136F5C]">{c.title}</Link>
                ))}
              </div>
            </section>
          )}

          <div className="rounded-xl bg-[#0E3B32] p-5 text-white">
            <p className="font-display text-[19px] font-extrabold">عِش الموقف كاملًا</p>
            <p className="mt-1 text-[14px] leading-7 text-white/85">في التطبيق يتغير الموقف بعد كل قرار، وتحصل على تقرير بكفاءاتك الخمس.</p>
            <Link prefetch={false} href={s.kind === "skill" ? "/app?open=lab" : "/app?open=sim"} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 font-bold text-[#B4532A]"><Smartphone className="h-5 w-5" /> جرّب في التطبيق</Link>
          </div>
          <div className="border-t border-[#EEF3F0] pt-5"><ShareRow path={`/classroom-problems/${s.slug}`} title={`${s.title}: كيف يتصرف المعلم؟`} /></div>
        </div>
      </article>

      <section className="mt-8">
        <h2 className="mb-3 font-display text-[19px] font-extrabold">مواقف أخرى</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {others.map((o) => (
            <Link key={o.id} href={`/classroom-problems/${o.slug}`} className="rounded-2xl border border-[#E2ECE6] bg-white p-4 hover:border-[#B4532A]">
              <span className="block font-bold text-[#14302A]">{o.title}</span>
              <span className="mt-1 block text-[12.5px] text-[#8AA095]">{o.stage}</span>
            </Link>
          ))}
        </div>
      </section>
    </WithSidebar>
  );
}
