// بيانات صفحة نتائج البحث: تُبنى مرة مع الموقع، والبحث نفسه يجري في المتصفح
import { lessonPath } from "@/lib/concept-canonical";
import { comparisonPath, problemPath } from "@/lib/folded";
import { publicBank } from "@/lib/public-bank";
import { allArticles, articleCourse } from "@/lib/articles";
import { COURSE_META } from "@/lib/site-nav";
import { PROBLEMS } from "@/lib/site-problems";
import { MISCONCEPTIONS } from "@/lib/misconceptions";
import { TOPICS } from "@/lib/topics";
import { COMPARISONS } from "@/lib/comparisons";
import { BOOKLETS, bookletSearchTerms } from "@/lib/booklets";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    a: allArticles().map((a) => [a.slug, a.title, `${a.description} ${a.tags.join(" ")}`, a.category, articleCourse(a)]),
    c: publicBank().concepts.map((c) => [c.id, c.courseId, c.title, c.explanation.slice(0, 400), lessonPath(c)]),
    p: PROBLEMS.map((s) => [s.slug, s.title, s.stage, s.intro, problemPath(s.slug)]),
    m: MISCONCEPTIONS.map((m) => [m.claim, m.fact, m.isTrue ? 1 : 0]),
    x: [
      ...BOOKLETS.map((b) => [`/booklets/${b.id}`, b.title, `${bookletSearchTerms(b.id)} ${b.desc}`, "ملزمة للقراءة والتحميل"]),
      ...TOPICS.map((t) => [`/topics/${t.slug}`, t.name, `${t.title} ${t.description}`, "موضوع"]),
      ...COMPARISONS.map((x) => [comparisonPath(x.slug), `الفرق بين ${x.a} و${x.b}`, x.tip, "مقارنة"]),
    ],
    k: Object.fromEntries(Object.entries(COURSE_META).map(([id, m]) => [id, [m.short, m.color]])),
  });
}
