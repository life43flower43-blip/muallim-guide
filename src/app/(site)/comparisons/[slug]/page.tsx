// صفحة مقارنة واحدة: كل جانب في بطاقة، والمفهومان تحت بعضهما في الهاتف وجنبًا إلى جنب في الشاشة الواسعة
import { comparisonPath, isFoldedComparison } from "@/lib/folded";
import type { Metadata } from "next";
import { withOg } from "@/lib/og";
import Link from "@/components/NoPrefetchLink";
import { notFound } from "next/navigation";
import { ChevronLeft, KeyRound } from "lucide-react";
import { SITE_URL, SITE_NAME, summary } from "@/lib/public-bank";
import { COMPARISONS, comparisonBySlug } from "@/lib/comparisons";
import { Crumbs, ShareRow, WithSidebar } from "@/components/site/Blocks";
import AdSlot from "@/components/site/AdSlot";
import { comparisonReady } from "@/lib/page-text";
import { robotsFor } from "@/lib/enough-text";
import LINKS from "@/lib/comparison-links.json";
import { articleBySlug } from "@/lib/articles";
import depthData from "../../../../../content/comparison-depth.json";

type Depth = { d: { h: string; p: string }[]; q: { q: string; a: string; why: string } };
const DEPTH = depthData as Record<string, Depth>;

export const dynamicParams = false;
export function generateStaticParams() {
  return COMPARISONS.filter((c) => !isFoldedComparison(c.slug)).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(args: Parameters<typeof _gm>[0]): Promise<Metadata> {
  return withOg(await _gm(args));
}

async function _gm({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = comparisonBySlug(slug);
  if (!c) return {};
  const title = `الفرق بين ${c.a} و${c.b}`;
  return {
    title: `${title} | ${SITE_NAME}`,
    // الجواب المباشر أولًا: الفرق في أول بند من المقارنة
    description: summary(`${c.a}: ${c.rows[0].a}، و${c.b}: ${c.rows[0].b}. مقارنة بأمثلة من الصف ومفتاح للتمييز في الاختبار.`),
    ...robotsFor(comparisonReady(c)),
    alternates: { canonical: `${SITE_URL}/comparisons/${slug}` },
  };
}

const A = "#136F5C";
const B = "#475569";

export default async function ComparisonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = comparisonBySlug(slug);
  if (!c) notFound();
  const i = COMPARISONS.findIndex((x) => x.slug === slug);
  const next = COMPARISONS[i + 1] ?? COMPARISONS[0];
  const seen = new Set<string>();
  const sameGroup = COMPARISONS.filter((x) => x.group === c.group && x.slug !== slug && x.slug !== next.slug).filter((x) => { const k = `${x.a}|${x.b}`; if (seen.has(k)) return false; seen.add(k); return true; });
  const path = `/comparisons/${slug}`;
  const full = ((LINKS as Record<string, string[]>)[slug] ?? []).map((x) => articleBySlug(x)).filter((x): x is NonNullable<typeof x> => !!x);

  return (
    <WithSidebar>
      <Crumbs items={[{ href: "/comparisons", label: "مقارنات تربوية" }, { label: `${c.a} أم ${c.b}` }]} />

      <article className="rounded-2xl border border-[#E2ECE6] bg-white p-4 sm:p-7">
        <h1 className="font-display text-[25px] font-extrabold leading-[1.6] text-[#14302A] sm:text-[30px]">
          الفرق بين {c.a} و{c.b}
        </h1>
        <p className="mt-1 text-[13px] font-bold text-[#136F5C]">{c.group}</p>

        <div className="mt-5 space-y-4">
          {c.rows.map((r) => (
            <section key={r.k} className="rounded-xl bg-[#F7FAF8] p-4">
              <p className="text-[15px] font-extrabold text-[#14302A]">{r.k}</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border-s-4 bg-white p-3.5" style={{ borderColor: A }}>
                  <p className="text-[13px] font-extrabold" style={{ color: A }}>{c.a}</p>
                  <p className="mt-1 text-[16px] leading-8 text-[#24403A]">{r.a}</p>
                </div>
                <div className="rounded-lg border-s-4 bg-white p-3.5" style={{ borderColor: B }}>
                  <p className="text-[13px] font-extrabold" style={{ color: B }}>{c.b}</p>
                  <p className="mt-1 text-[16px] leading-8 text-[#24403A]">{r.b}</p>
                </div>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-[#CFE3D9] bg-[#EEF5F1] p-4">
          <p className="flex gap-2 text-[16px] leading-8 text-[#14302A]"><KeyRound className="mt-2 h-4 w-4 shrink-0 text-[#136F5C]" /><span>{c.tip}</span></p>
        </div>

        <AdSlot />

        {DEPTH[c.slug] && (
          <div className="mt-7 space-y-7">
            {DEPTH[c.slug].d.map((s) => {
              const lines = s.p.split("\n");
              const isItem = (l: string) => l.startsWith("• ") || /^\d+\. /.test(l);
              const first = lines.findIndex(isItem);
              const last = lines.length - 1 - [...lines].reverse().findIndex(isItem);
              const para = (l: string) => <p key={l} className="text-[17px] leading-[1.95] text-[#24403A]">{l}</p>;
              return (
                <section key={s.h} className="space-y-3">
                  <h2 className="font-display text-[21px] font-extrabold leading-[1.6] text-[#14302A]">{s.h}</h2>
                  {first < 0 ? lines.map(para) : (
                    <>
                      {lines.slice(0, first).map(para)}
                      <ul className="list-disc space-y-2 ps-5 marker:text-[#168477]">
                        {lines.slice(first, last + 1).filter(isItem).map((l) => <li key={l} className="text-[17px] leading-[1.9] text-[#24403A]">{l.replace(/^(• |\d+\. )/, "")}</li>)}
                      </ul>
                      {lines.slice(last + 1).map(para)}
                    </>
                  )}
                </section>
              );
            })}
            <section className="rounded-xl border border-[#C5E5DF] p-4">
              <h2 className="text-[17px] font-bold leading-[1.9] text-[#14302A]">{DEPTH[c.slug].q.q}</h2>
              <p className="mt-3 text-[16px] leading-8 text-[#14302A]"><span className="font-extrabold text-[#168477]">الإجابة: </span>{DEPTH[c.slug].q.a}</p>
              <p className="mt-2 text-[16px] leading-8 text-[#24403A]"><span className="font-extrabold">التفسير: </span>{DEPTH[c.slug].q.why}</p>
            </section>
          </div>
        )}

        {full.length > 0 && (
          <section className="mt-7">
            <p className="text-[14px] font-bold text-[#6B8077]">مقالات قريبة</p>
            <ul className="mt-3 space-y-2">
              {full.map((a) => (
                <li key={a.slug}><Link href={`/articles/${a.slug}`} className="block rounded-xl border border-[#E2ECE6] px-4 py-3 font-bold leading-7 text-[#168477] hover:bg-[#F7FAF8]">{a.title} ←</Link></li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-6 border-t border-[#EEF3F0] pt-5"><ShareRow path={path} title={`الفرق بين ${c.a} و${c.b}`} /></div>
      </article>

      <Link href={comparisonPath(next.slug)} className="mt-5 block rounded-2xl border-2 border-[#136F5C] bg-white p-5 hover:bg-[#F7FAF8]">
        <span className="text-[13px] font-extrabold text-[#136F5C]">المقارنة التالية</span>
        <span className="mt-1.5 block font-display text-[19px] font-extrabold leading-8 text-[#14302A]">{next.a} أم {next.b}</span>{" "}
        <span className="mt-3 inline-flex items-center gap-1 rounded-xl bg-[#136F5C] px-4 py-2 text-[15px] font-bold text-white">تابع <ChevronLeft className="h-4 w-4" /></span>
      </Link>

      {sameGroup.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 font-display text-[19px] font-extrabold text-[#14302A]">مقارنات أخرى في {c.group}</h2>
          <ul className="divide-y divide-[#EEF3F0] overflow-hidden rounded-2xl border border-[#E2ECE6] bg-white">
            {sameGroup.map((x) => (
              <li key={x.slug}>
                <Link href={comparisonPath(x.slug)} className="flex items-center gap-3 px-4 py-3.5 hover:bg-[#F7FAF8]">
                  <span className="min-w-0 flex-1 text-[15px] font-bold leading-7 text-[#14302A]">{x.a} <span className="mx-1 font-normal text-[#8AA095]">أم</span> {x.b}</span>
                  <ChevronLeft className="h-4 w-4 shrink-0 text-[#9AB0A6]" />
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/comparisons" className="mt-3 inline-block text-[14px] font-bold text-[#136F5C]">كل المقارنات ←</Link>
        </section>
      )}
    </WithSidebar>
  );
}
