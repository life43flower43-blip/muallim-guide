import { isFoldedComparison, isFoldedProblem } from "@/lib/folded";
import { CONCEPT_CANONICAL } from "@/lib/concept-canonical";
import { COMPARISONS } from "@/lib/comparisons";
import type { MetadataRoute } from "next";
import { SPECIALTIES } from "@/lib/specialties";
import { SITE_URL, publicBank } from "@/lib/public-bank";
import { APP_SECTIONS } from "@/lib/site-nav";
import { allArticles, allArticleCats } from "@/lib/articles";
import { BOOKLETS } from "@/lib/booklets";
import { TOPICS } from "@/lib/topics";
import { PROBLEMS } from "@/lib/site-problems";
import { comparisonReady, problemReady, topicReady } from "@/lib/page-text";
import { enoughText } from "@/lib/enough-text";
import lastmod from "@/lib/lastmod.json";
import { lessonDepth, lessonReleaseDay } from "@/lib/lesson-depth";
import { tooShortForSearch } from "@/lib/lesson-index";

// المقالات المجدولة تظهر في موعدها دون إعادة بناء
export const revalidate = 3600;

/** آخر تحديث لمحتوى بنك المفاهيم والأسئلة والصفحات الثابتة — يُحدَّث مع كل تعديل جوهري للمحتوى */
const CONTENT_UPDATED = "2026-11-10";
// آخر تحديث فعلي لصفحات الدروس والمقارنات: أوصاف جديدة لكلها، وشرح معمق لـ٦٦ درسًا
const CONCEPTS_UPDATED = "2026-11-23";

export const dynamic = "force-static";

/** آخر تعديل حقيقي من تاريخ git (scripts/lastmod.mjs) */
const LM = lastmod as { concepts: Record<string, string>; files: Record<string, string> };
const maxDate = (...d: (string | undefined)[]) => d.filter(Boolean).sort().pop() ?? CONTENT_UPDATED;
const pageFile = (p: string) => `src/app/(site)${p ? "/" + p.replace(/^\//, "") : ""}/page.tsx`;
/** تاريخ صفحة ثابتة: آخر تعديل لملفها، ولصفحات القوائم الديناميكية آخر تعديل لملفها وبياناتها */
function pageDate(p: string): string {
  const dyn: [RegExp, string[]][] = [
    [/^\/specialized\/.+/, ["src/app/(site)/specialized/[slug]/page.tsx", "src/lib/specialties.ts"]],
    [/^\/sections\/.+/, ["src/app/(site)/sections/[slug]/page.tsx", "src/lib/site-nav.ts"]],
  ];
  const d = dyn.find(([r]) => r.test(p));
  return maxDate(...(d ? d[1].map((f) => LM.files[f]) : [LM.files[pageFile(p)]]));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const b = publicBank();
  const fixed = ["", "/learn", "/articles", "/practice-test", "/license-questions", "/license-guide", "/standards", "/license-calculator", "/weekly-test", "/teacher-exams", "/specialized", ...SPECIALTIES.filter((x) => enoughText(x)).map((x) => `/specialized/${x.slug}`), "/tatbeeq", "/misconceptions", "/classroom-problems", "/mind-maps", "/comparisons", "/glossary", "/booklets", ...BOOKLETS.filter((x) => enoughText(x)).map((b) => `/booklets/${b.id}`), "/sections", ...APP_SECTIONS.filter((x) => enoughText(x)).map((s) => `/sections/${s.slug}`), "/about", "/privacy", "/terms", "/contact"].map((p) => ({ url: `${SITE_URL}${p}`, lastModified: pageDate(p), changeFrequency: "monthly" as const, priority: p === "/learn" ? 0.9 : 0.5 }));
  const comparisons = COMPARISONS.filter((c) => comparisonReady(c) && !isFoldedComparison(c.slug)).map((c) => ({ url: `${SITE_URL}/comparisons/${c.slug}`, lastModified: maxDate((LM as unknown as { cmp?: Record<string, string> }).cmp?.[c.slug] ?? LM.files["src/lib/comparisons.ts"]), changeFrequency: "monthly" as const, priority: 0.5 }));
  const courses = Object.keys(b.courses).map((id) => ({ url: `${SITE_URL}/learn/${id}`, lastModified: maxDate(...b.concepts.filter((c) => c.courseId === id).map((c) => LM.concepts[c.id])), changeFrequency: "monthly" as const, priority: 0.8 }));
  // الدروس الأغنى محتوى أولًا بأولوية أعلى، فيزحف إليها جوجل قبل الأقل
  const richness = (c: { id: string; explanation: string }) => c.explanation.length + lessonDepth(c.id).reduce((n, x) => n + x.p.length, 0);
  const concepts = b.concepts
    .filter((c) => !CONCEPT_CANONICAL[c.id] && !tooShortForSearch(c))
    .map((c) => ({ c, r: richness(c) }))
    .sort((x, y) => y.r - x.r)
    .map(({ c, r }) => ({ url: `${SITE_URL}/learn/${c.courseId}/${c.id}`, lastModified: lessonReleaseDay(c.id) ?? LM.concepts[c.id] ?? CONCEPTS_UPDATED, changeFrequency: "monthly" as const, priority: r >= 1000 ? 0.8 : r >= 700 ? 0.7 : 0.5 }));
  const articles = allArticles().map((a) => ({ url: `${SITE_URL}/articles/${a.slug}`, lastModified: a.reviewed && a.reviewed > a.updated ? a.reviewed : a.updated, changeFrequency: "monthly" as const, priority: 0.8 }));
  const cats = allArticleCats().map((c) => ({ url: `${SITE_URL}/articles/c/${c.slug}`, lastModified: maxDate(...allArticles().filter((a) => a.category === c.name).map((a) => a.updated)), changeFrequency: "weekly" as const, priority: 0.6 }));
  const problems = PROBLEMS.filter((p) => problemReady(p) && !isFoldedProblem(p.slug)).map((x) => ({ url: `${SITE_URL}/classroom-problems/${x.slug}`, lastModified: maxDate(LM.files["src/lib/site-problems.ts"]), changeFrequency: "monthly" as const, priority: 0.7 }));
  const topics = [{ url: `${SITE_URL}/topics`, lastModified: maxDate(LM.files["src/lib/topics.ts"]), changeFrequency: "weekly" as const, priority: 0.8 }, ...TOPICS.filter(topicReady).map((t) => ({ url: `${SITE_URL}/topics/${t.slug}`, lastModified: maxDate(LM.files["src/lib/topics.ts"]), changeFrequency: "weekly" as const, priority: 0.8 }))];
  return [...fixed, ...courses, ...topics, ...articles, ...cats, ...problems, ...concepts, ...comparisons];
}
