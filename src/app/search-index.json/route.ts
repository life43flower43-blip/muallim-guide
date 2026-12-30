// فهرس خفيف لعناوين الموقع، يستعمله مربع البحث لعرض الاقتراحات أثناء الكتابة
import { comparisonPath } from "@/lib/folded";
import { lessonPath } from "@/lib/concept-canonical";
import { publicBank } from "@/lib/public-bank";
import { allArticles } from "@/lib/articles";
import { courseMeta } from "@/lib/site-nav";
import { TOPICS } from "@/lib/topics";
import { COMPARISONS } from "@/lib/comparisons";
import { BOOKLETS, bookletSearchTerms } from "@/lib/booklets";

export const dynamic = "force-static";
export const revalidate = 3600;

export function GET() {
  const items = [
    ...allArticles().map((a) => ({ t: a.title, u: `/articles/${a.slug}`, c: "مقال" })),
    ...publicBank().concepts.map((c) => ({ t: c.title, u: lessonPath(c), c: courseMeta(c.courseId).short })),
    ...TOPICS.map((t) => ({ t: t.name, u: `/topics/${t.slug}`, c: "موضوع" })),
    ...COMPARISONS.map((x) => ({ t: `الفرق بين ${x.a} و${x.b}`, u: comparisonPath(x.slug), c: "مقارنة" })),
    ...BOOKLETS.map((b) => ({ t: `${b.title} ${bookletSearchTerms(b.id)}`, u: `/booklets/${b.id}`, c: "ملزمة" })),
  ];
  return Response.json(items, { headers: { "Cache-Control": "public, max-age=3600" } });
}
