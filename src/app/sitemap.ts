import { CONCEPT_CANONICAL } from "@/lib/concept-canonical";
import { COMPARISONS } from "@/lib/comparisons";
import type { MetadataRoute } from "next";
import { SPECIALTIES } from "@/lib/specialties";
import { SITE_URL, publicBank } from "@/lib/public-bank";
import { APP_SECTIONS } from "@/lib/site-nav";
import { allArticles, allArticleCats } from "@/lib/articles";
import { TOPICS } from "@/lib/topics";
import { PROBLEMS } from "@/lib/site-problems";
import depthData from "../../content/concept-depth.json";

const DEPTH = depthData as Record<string, { h: string; p: string }[]>;

// المقالات المجدولة تظهر في موعدها دون إعادة بناء
export const revalidate = 3600;

/** آخر تحديث لمحتوى بنك المفاهيم والأسئلة والصفحات الثابتة — يُحدَّث مع كل تعديل جوهري للمحتوى */
const CONTENT_UPDATED = "2026-11-10";
// آخر تحديث فعلي لصفحات الدروس والمقارنات: أوصاف جديدة لكلها، وشرح معمق لـ٦٦ درسًا
const CONCEPTS_UPDATED = "2026-11-23";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const b = publicBank();
  const fixed = ["", "/learn", "/articles", "/practice-test", "/license-questions", "/license-guide", "/standards", "/license-calculator", "/weekly-test", "/teacher-exams", "/specialized", ...SPECIALTIES.map((x) => `/specialized/${x.slug}`), "/tatbeeq", "/misconceptions", "/classroom-problems", "/mind-maps", "/comparisons", "/glossary", "/sections", ...APP_SECTIONS.map((s) => `/sections/${s.slug}`), "/about", "/editorial-policy", "/privacy", "/terms", "/contact"].map((p) => ({ url: `${SITE_URL}${p}`, lastModified: CONTENT_UPDATED, changeFrequency: "monthly" as const, priority: p === "/learn" ? 0.9 : 0.5 }));
  const comparisons = COMPARISONS.map((c) => ({ url: `${SITE_URL}/comparisons/${c.slug}`, lastModified: CONCEPTS_UPDATED, changeFrequency: "monthly" as const, priority: 0.5 }));
  const courses = Object.keys(b.courses).map((id) => ({ url: `${SITE_URL}/learn/${id}`, lastModified: CONTENT_UPDATED, changeFrequency: "monthly" as const, priority: 0.8 }));
  // الدروس الأغنى محتوى أولًا بأولوية أعلى، فيزحف إليها جوجل قبل الأقل
  const richness = (c: { id: string; explanation: string }) => c.explanation.length + (DEPTH[c.id] ?? []).reduce((n, x) => n + x.p.length, 0);
  const concepts = b.concepts
    .filter((c) => !CONCEPT_CANONICAL[c.id])
    .map((c) => ({ c, r: richness(c) }))
    .sort((x, y) => y.r - x.r)
    .map(({ c, r }) => ({ url: `${SITE_URL}/learn/${c.courseId}/${c.id}`, lastModified: CONCEPTS_UPDATED, changeFrequency: "monthly" as const, priority: r >= 1000 ? 0.8 : r >= 700 ? 0.7 : 0.5 }));
  const articles = allArticles().map((a) => ({ url: `${SITE_URL}/articles/${a.slug}`, lastModified: a.reviewed && a.reviewed > a.updated ? a.reviewed : a.updated, changeFrequency: "monthly" as const, priority: 0.8 }));
  const cats = allArticleCats().map((c) => ({ url: `${SITE_URL}/articles/c/${c.slug}`, lastModified: CONTENT_UPDATED, changeFrequency: "weekly" as const, priority: 0.6 }));
  const problems = PROBLEMS.map((x) => ({ url: `${SITE_URL}/classroom-problems/${x.slug}`, lastModified: CONTENT_UPDATED, changeFrequency: "monthly" as const, priority: 0.7 }));
  const topics = [{ url: `${SITE_URL}/topics`, lastModified: CONTENT_UPDATED, changeFrequency: "weekly" as const, priority: 0.8 }, ...TOPICS.map((t) => ({ url: `${SITE_URL}/topics/${t.slug}`, lastModified: CONTENT_UPDATED, changeFrequency: "weekly" as const, priority: 0.8 }))];
  return [...fixed, ...courses, ...topics, ...articles, ...cats, ...problems, ...concepts, ...comparisons];
}
