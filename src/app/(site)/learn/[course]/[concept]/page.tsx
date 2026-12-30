import type { Metadata } from "next";
import { withOg } from "@/lib/og";
import { Fragment } from "react";
import dynamic from "next/dynamic";
// مكوّن التدريب يُحمَّل في حزمة منفصلة فلا يثقل أول تحميل للصفحة
const QuizRunner = dynamic(() => import("@/components/site/QuizRunner"));
import type { SiteQ } from "@/lib/site-nav";
import { ConceptDiagram, uniqueDiagrams } from "@/components/app/Diagrams";
import { referencesFor } from "@/lib/references";
import Link from "@/components/NoPrefetchLink";
import { notFound } from "next/navigation";
import AdSlot from "@/components/site/AdSlot";
import ReadProgress from "@/components/site/ReadProgress";
import { FoldedComparison, FoldedProblem } from "@/components/site/Folded";
import { comparisonsIn, problemsIn } from "@/lib/folded";
import { ChevronLeft } from "lucide-react";
import { ad } from "@/lib/arabic";
import { courseMeta } from "@/lib/site-nav";
import { CatBadge, ConceptList, Crumbs, paragraphs, SectionTitle, ShareRow, TelegramCard, Thumb, WithSidebar } from "@/components/site/Blocks";
import { photoFor } from "@/components/site/Cover";
import { relatedArticles, articleBySlug } from "@/lib/articles";
import LINKS from "@/lib/lesson-article-links.json";
import { CONCEPT_CANONICAL, MERGED_INTO, topicTitle } from "@/lib/concept-canonical";
import { conceptImage2 } from "@/lib/concept-images-2";
import { bestExamples, lead, lessonDepth } from "@/lib/lesson-depth";
import { tooShortForSearch } from "@/lib/lesson-index";
import { SITE_URL, SITE_NAME, chapterLabel, conceptQuestions, courseChapters, publicBank, summary } from "@/lib/public-bank";

export const dynamicParams = false;
export function generateStaticParams() {
  // الدرس المضموم إلى صفحة أكبر لا صفحة له: عنوانه القديم يُحوَّل إليها (scripts/redirects.mjs)
  return publicBank().concepts.filter((c) => !CONCEPT_CANONICAL[c.id]).map((c) => ({ course: c.courseId, concept: c.id }));
}

const find = (course: string, id: string) => publicBank().concepts.find((c) => c.id === id && c.courseId === course);

export async function generateMetadata(args: Parameters<typeof _gm>[0]): Promise<Metadata> {
  return withOg(await _gm(args));
}

async function _gm({ params }: { params: Promise<{ course: string; concept: string }> }): Promise<Metadata> {
  const { course, concept } = await params;
  const c = find(course, concept);
  if (!c) return {};
  const url = `${SITE_URL}/learn/${course}/${concept}`;
  const t = topicTitle(c);
  // الوصف يبدأ بتعريف المفهوم نفسه، وهو الجواب المباشر عما يبحث عنه القارئ
  // «الفكرة باختصار» أوضح جواب للباحث، ثم يكمل الوصف من أول الشرح
  const desc = summary(c.rule ? `${c.rule} ${c.explanation}` : c.explanation);
  return {
    title: t.length > 52 ? { absolute: t } : `${t} | ${SITE_NAME}`,
    description: desc,
    keywords: [c.title, `ما هو ${c.title}`, `شرح ${c.title}`, `تعريف ${c.title}`, chapterLabel(c.chapter), publicBank().courses[course], "اختبار الرخصة المهنية للمعلمين", "مفاهيم تربوية"],
    ...(tooShortForSearch(c) ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical: url },
    openGraph: { title: t, description: desc, url, siteName: SITE_NAME, locale: "ar_SA", type: "article", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  };
}

export default async function ConceptPage({ params }: { params: Promise<{ course: string; concept: string }> }) {
  const { course, concept } = await params;
  const c = find(course, concept);
  if (!c) notFound();
  const bank = publicBank();
  const courseName = bank.courses[course];
  // الدروس المجاورة: الصفحات الجامعة وحدها، بلا الدروس المضمومة إليها
  const chapters = courseChapters(course);
  const chIdx = chapters.findIndex((ch) => ch.concepts.some((x) => x.id === c.id));
  const siblings = chapters[chIdx]?.concepts ?? [];
  const pos = siblings.findIndex((x) => x.id === c.id);
  const prev = siblings[pos - 1];
  const next = siblings[pos + 1] ?? chapters[chIdx + 1]?.concepts[0];
  const nextNewChapter = !siblings[pos + 1] && !!next;
  // الأسئلة من الدرس ومن كل درس مضموم إليه بالتساوي
  const pools = [c.id, ...(MERGED_INTO.get(c.id) ?? [])].map(conceptQuestions).filter((q) => q.length);
  const sample = Array.from({ length: 8 }).flatMap((_, i) => (pools.length ? (pools[i % pools.length][Math.floor(i / pools.length)] ?? []) : []));
  const quiz: SiteQ[] = sample
    .filter((q) => q.options.length >= 2 && q.options.some((o) => o.isCorrect))
    .map((q) => ({
      id: q.id,
      q: q.question,
      options: q.options.map((o) => o.text),
      correct: q.options.findIndex((o) => o.isCorrect),
      reason: q.reason,
      course: courseMeta(c.courseId).short,
      href: `/learn/${c.courseId}/${c.id}`,
      concept: c.title,
    }));
  // حين يكون للدليل أقسام: افتتاحه قصير ومثال واحد على الأكثر في المدخل، والشرح في الأقسام
  const hasDepth = lessonDepth(c.id).length > 0;
  const intro = hasDepth ? lead(c.explanation, 80) : c.explanation;
  const examples = bestExamples(c, hasDepth ? 1 : 2);
  const foldedProblems = problemsIn(c.id);
  const foldedComparisons = comparisonsIn(c.id);
  // مدخل الصفحة بحسب مادتها: موقف من الصف، أو جدول مقارنة، أو مثال، أو القاعدة، أو التعريف
  const entries = [foldedProblems.length && "scene", foldedComparisons.length && "table", /«/.test(examples[0] ?? "") && "example", c.rule && "rule", "definition"].filter((x): x is string => !!x);
  const opening = entries[[...c.id].reduce((n, ch) => n * 31 + ch.charCodeAt(0), 7) % Math.min(entries.length, 3)];
  // أول جملة من الشرح هي الجواب المباشر، وتظهر بخط أوضح في أول الصفحة
  const sentences = intro.replace(/\n+/g, " ").split(/(?<=[.؟!])\s+/);
  let answer = sentences[0] ?? "";
  if (answer.length < 60 && sentences[1]) answer += " " + sentences[1];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: topicTitle(c),
    description: summary(c.explanation),
    inLanguage: "ar",
    learningResourceType: "Concept explanation",
    educationalLevel: "Higher education",
    isPartOf: { "@type": "Course", name: courseName, url: `${SITE_URL}/learn/${course}` },
    url: `${SITE_URL}/learn/${course}/${c.id}`,
  };

  const mainSlug = (LINKS.lesson as Record<string, string>)[c.id];
  const mainArticle = mainSlug ? articleBySlug(mainSlug) : undefined;
  const related = mainArticle ? [mainArticle, ...relatedArticles(c.title).filter((x) => x.slug !== mainArticle.slug)].slice(0, 3) : relatedArticles(c.title);
  const m = courseMeta(course);
  const path = `/learn/${course}/${c.id}`;
  // الصورة الثانية للمفهوم تُدرج في منتصف أقسام الشرح (أو بعد الشرح إن لم توجد أقسام)
  const depthSections = lessonDepth(c.id);
  const depthMid = Math.floor(depthSections.length / 2);
  const img2 = conceptImage2(c.id);
  const secondImg = img2 ? (
    <img
      src={img2}
      alt={`${topicTitle(c)}: رسم توضيحي`}
      width={1200}
      height={675}
      loading="lazy"
      className="w-full rounded-xl border border-[#E2ECE6] object-cover"
    />
  ) : null;

  return (
    <WithSidebar lean>
      <ReadProgress color={m.color} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            jsonLd,
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: "المحاور", item: `${SITE_URL}/learn` },
                { "@type": "ListItem", position: 3, name: courseName, item: `${SITE_URL}/learn/${course}` },
                { "@type": "ListItem", position: 4, name: topicTitle(c), item: `${SITE_URL}${path}` },
              ],
            },
          ]),
        }}
      />
      <Crumbs items={[{ href: "/learn", label: "المحاور" }, { href: `/learn/${course}`, label: m.short }, { label: topicTitle(c) }]} />

      <article className="overflow-hidden rounded-2xl border border-[#E2ECE6] bg-white">
        {photoFor(c.id) && <Thumb c={{ ...c, title: topicTitle(c) }} className="h-56 sm:h-72" />}
        <div className="space-y-7 p-4 sm:p-7">
          <header>
            <h1 className="font-display text-[26px] font-extrabold leading-[1.55] sm:text-[32px]">{topicTitle(c)}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#6B8077]">
              <CatBadge id={course} />
              <span>{chapterLabel(c.chapter)}</span>
            </div>
          </header>

          <div id="concept-text" className="space-y-7">
          {opening === "scene" && <FoldedProblem p={foldedProblems[0]} />}
          {opening === "table" && <FoldedComparison c={foldedComparisons[0]} />}
          {opening === "example" && <p className="text-[17.5px] leading-[1.95] text-[#24403A]">{examples[0]}</p>}
          {opening === "rule" && <p className="rounded-xl border-s-4 border-[#136F5C] bg-[#EEF5F1] px-4 py-3.5 text-[16px] font-bold leading-8 text-[#14302A]">{c.rule}</p>}
          <p className="text-[17.5px] font-bold leading-[1.9] text-[#24403A]">{answer}</p>
          <section className="space-y-4">
            {paragraphs(intro).map((p, i) => (i === 0 ? p.replace(answer, "").trim() : p)).filter(Boolean).map((p, i) => (
              <p key={i} className="text-[17px] leading-[1.95] text-[#24403A]">{p}</p>
            ))}
          </section>
          {depthSections.map((s, di) => {
            const lines = s.p.split("\n");
            const items = lines.filter((l) => l.startsWith("• "));
            const text = lines.filter((l) => !l.startsWith("• "));
            const lead = items.length ? text.filter((_, i) => i < lines.indexOf(items[0])) : text;
            const tail = items.length ? text.filter((l) => lines.indexOf(l) > lines.indexOf(items[items.length - 1])) : [];
            return (
              <Fragment key={s.h}>
                <section id={s.id} className="scroll-mt-20 space-y-3">
                  {s.sub
                    ? <h3 className="font-display text-[18px] font-extrabold leading-[1.6] text-[#24403A]">{s.h}</h3>
                    : <h2 className="font-display text-[21px] font-extrabold leading-[1.6] text-[#14302A]">{s.h}</h2>}
                  {lead.map((l, i) => <p key={i} className="text-[17px] leading-[1.95] text-[#24403A]">{l}</p>)}
                  {items.length > 0 && (
                    <ul className="space-y-2 ps-5 marker:text-[#168477] list-disc">
                      {items.map((l, i) => <li key={i} className="text-[17px] leading-[1.9] text-[#24403A]">{l.slice(2)}</li>)}
                    </ul>
                  )}
                  {tail.map((l, i) => <p key={i} className="text-[17px] leading-[1.95] text-[#24403A]">{l}</p>)}
                </section>
                {di === depthMid && secondImg}
              </Fragment>
            );
          })}
          {!depthSections.length && secondImg}
          {foldedComparisons.slice(opening === "table" ? 1 : 0).map((x) => <FoldedComparison key={x.slug} c={x} />)}
          {foldedProblems.slice(opening === "scene" ? 1 : 0).map((x) => <FoldedProblem key={x.slug} p={x} />)}
          {c.rule && opening !== "rule" && (
            <div className="rounded-xl border-s-4 border-[#136F5C] bg-[#EEF5F1] px-4 py-3.5">
              <p className="text-[16px] font-bold leading-8 text-[#14302A]">{c.rule}</p>
            </div>
          )}
          </div>

          {uniqueDiagrams([c.id, ...(MERGED_INTO.get(c.id) ?? [])]).slice(0, 2).map((id) => <ConceptDiagram key={id} conceptId={id} pageTitle={bank.concepts.find((x) => x.id === id)?.title ?? c.title} />)}

          <AdSlot />

          {!hasDepth && examples.length > (opening === "example" ? 1 : 0) && (
            <ul className="space-y-3">
              {examples.slice(opening === "example" ? 1 : 0).map((e, i) => (
                <li key={i} className="rounded-xl bg-[#F4F8F6] p-4 leading-8 text-[#24403A]">{e}</li>
              ))}
            </ul>
          )}

          {quiz.length > 0 && (
            <section>
              {/* اختبار تفاعلي: يختار الطالب إجابته فيُصحَّح فورًا مع الشرح */}
              <QuizRunner questions={quiz} title="اختبر فهمك" onConceptPage />
            </section>
          )}

          {related.length > 0 && (
            <section>
              <p className="mb-3 text-[14px] font-bold text-[#6B8077]">مقالات قريبة</p>
              <ul className="space-y-2">
                {related.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/articles/${a.slug}`} className="block rounded-xl border border-[#E2ECE6] px-4 py-3 font-bold leading-7 text-[#168477] hover:bg-[#F7FAF8]">{a.title} ←</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {referencesFor(c).length > 0 && (
            <section>
              <h2 className="mb-2 font-display text-[19px] font-extrabold">المرجع</h2>
              <ul className="space-y-1.5 leading-8 text-[#4D635A]">
                {referencesFor(c).map((r) => <li key={r}>{r}</li>)}
              </ul>
            </section>
          )}

          <div className="border-t border-[#EEF3F0] pt-5"><ShareRow path={path} title={topicTitle(c)} /></div>

          <div className="rounded-xl bg-[#136F5C] p-5 text-white">
            <p className="font-display text-[19px] font-extrabold">تدرّب على هذا المفهوم</p>
            <p className="mt-1 text-[14px] leading-7 text-white/85">أسئلة بشرح بعد كل إجابة، ومراجعة لأخطائك في موعدها، مجانًا.</p>
            <Link prefetch={false} href={`/app#concept=${c.id}`} rel="nofollow" className="mt-3 inline-block rounded-xl bg-white px-5 py-2.5 font-bold text-[#136F5C]">ابدأ التدريب</Link>
          </div>
        </div>
      </article>

      {next && (
        <Link href={`/learn/${next.courseId}/${next.id}`} className="group mt-5 block rounded-2xl border-2 border-[#136F5C] bg-white p-5 hover:bg-[#F7FAF8]">
          <span className="text-[13px] font-extrabold text-[#136F5C]">{nextNewChapter ? `الفصل التالي: ${chapterLabel(next.chapter)}` : "المفهوم التالي"}</span>
          <span className="mt-1.5 block font-display text-[20px] font-extrabold leading-8 text-[#14302A]">{next.title}</span>
          {next.rule && <span className="mt-1.5 line-clamp-2 block leading-7 text-[#4D635A]">{next.rule}</span>}
          <span className="mt-3 inline-flex items-center gap-1 rounded-xl bg-[#136F5C] px-4 py-2 text-[15px] font-bold text-white">تابع القراءة <ChevronLeft className="h-4 w-4" /></span>
        </Link>
      )}
      <TelegramCard className="mt-3" />

      {prev && (
        <Link href={`/learn/${course}/${prev.id}`} className="mt-3 flex items-center gap-2 px-1 text-[14px] text-[#6B8077] hover:text-[#136F5C]">
          <span>السابق:</span><span className="font-bold">{prev.title}</span>
        </Link>
      )}

      {siblings.length > 1 && (
        <section className="mt-8">
          <SectionTitle title={`في هذا الفصل: ${chapterLabel(c.chapter)}`} color={m.color} more={{ href: `/learn/${course}`, label: "كل الفصول" }} />
          <ConceptList concepts={siblings} currentId={c.id} />
        </section>
      )}
    </WithSidebar>
  );
}
