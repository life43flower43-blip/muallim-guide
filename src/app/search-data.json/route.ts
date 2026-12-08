// بيانات صفحة نتائج البحث: تُبنى مرة مع الموقع، والبحث نفسه يجري في المتصفح
import { publicBank } from "@/lib/public-bank";
import { allArticles, articleCourse } from "@/lib/articles";
import { COURSE_META } from "@/lib/site-nav";
import { PROBLEMS } from "@/lib/site-problems";
import { MISCONCEPTIONS } from "@/lib/misconceptions";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    a: allArticles().map((a) => [a.slug, a.title, `${a.description} ${a.tags.join(" ")}`, a.category, articleCourse(a)]),
    c: publicBank().concepts.map((c) => [c.id, c.courseId, c.title, c.explanation.slice(0, 400)]),
    p: PROBLEMS.map((s) => [s.slug, s.title, s.stage, s.intro]),
    m: MISCONCEPTIONS.map((m) => [m.claim, m.fact, m.isTrue ? 1 : 0]),
    k: Object.fromEntries(Object.entries(COURSE_META).map(([id, m]) => [id, [m.short, m.color]])),
  });
}
