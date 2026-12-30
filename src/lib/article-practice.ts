// ما يتدرب عليه القارئ بعد المقال: أسئلة من بنك الموقع عن مفاهيم المقال نفسه، وملزمة صاحب النظرية
import { lessonPath } from "@/lib/concept-canonical";
import { publicBank, conceptQuestions } from "./public-bank";
import { courseMeta, type SiteQ } from "./site-nav";
import PICKS from "./article-quiz.json";
import { BOOKLETS, type Booklet } from "./booklets";

/** ثلاثة أسئلة على الأكثر عن موضوع المقال نفسه. الدروس مختارة يدويًا في article-quiz.json، والمقال غير المذكور فيه بلا أسئلة. لا تُضاف إليه إلا المقالات المختصة بالتعليم، لا مقالات الأسرة والنفس العامة */
export function articleQuiz(slug: string, max = 3): SiteQ[] {
  const byId = new Map(publicBank().concepts.map((c) => [c.id, c]));
  const sets = ((PICKS as Record<string, string[]>)[slug] ?? [])
    .map((id) => byId.get(id))
    .filter((c) => !!c)
    .map((c) =>
      conceptQuestions(c.id)
        .filter((q) => q.options.length >= 2 && q.options.some((o) => o.isCorrect))
        .map((q): SiteQ => ({
          id: q.id,
          q: q.question,
          options: q.options.map((o) => o.text),
          correct: q.options.findIndex((o) => o.isCorrect),
          reason: q.reason,
          course: courseMeta(c.courseId).short,
          href: lessonPath(c),
          concept: c.title,
        })),
    );
  const out: SiteQ[] = [];
  for (let k = 0; out.length < max && sets.some((s) => s[k]); k++) for (const s of sets) if (s[k] && out.length < max) out.push(s[k]);
  return out;
}

const NAME: Record<string, RegExp> = {
  piaget: /بياجيه/, vygotsky: /في?جوتسكي/, bruner: /برونر/, skinner: /سكنر/, thorndike: /ثورندايك/, pavlov: /بافلوف/, bandura: /باندورا/,
  kohler: /كوهلر|الاستبصار/, ausubel: /أوزوبل/, gagne: /جانييه/, tolman: /تولمان/, maslow: /ماسلو/, rogers: /روجرز/, gardner: /جاردنر|الذكاءات المتعددة/,
};
/** الملزمة التي يدور المقال حول صاحبها: من العنوان والوسوم فقط، لا من ذكر عابر في النص */
export function articleBooklet(a: { slug: string; title: string; tags: string[] }): Booklet | undefined {
  const head = `${a.title} ${a.tags.join(" ")}`;
  return BOOKLETS.find((b) => b.related.href === `/articles/${a.slug}`) ?? BOOKLETS.find((b) => NAME[b.id]?.test(head));
}
