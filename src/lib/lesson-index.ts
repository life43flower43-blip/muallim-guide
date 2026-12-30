// الدروس التي ما زال نصها أقصر من أن يفيد الباحث تبقى مفتوحة للزائر، ولا تُعرض في بحث جوجل حتى تُوسَّع.
// الحساب آلي: حين يطول النص يعود الدرس إلى البحث وخريطة الموقع وحده.
import { CONCEPT_CANONICAL } from "./concept-canonical";
import { comparisonsIn, problemsIn } from "./folded";
import { MIN_WORDS, textWords } from "./enough-text";
import { bestExamples, lead, lessonDepth } from "./lesson-depth";

type Lesson = { id: string; explanation: string; example?: string; examples?: string[] };
const words = (s = "") => s.split(/\s+/).filter(Boolean).length;

export function lessonWords(c: Lesson): number {
  const depth = lessonDepth(c.id);
  return [...(depth.length ? [lead(c.explanation, 80)] : [c.explanation, ...bestExamples(c, 2)]), ...depth.map((x) => `${x.h} ${x.p}`)].reduce((n, x) => n + words(x), 0) + textWords(comparisonsIn(c.id).map((x) => [x.a, x.b, x.rows, x.tip, x.more])) + textWords(problemsIn(c.id).map((x) => [x.title, x.intro, x.startText, x.options, x.end]));
}

/** درس قصير لا يُعرض في البحث. الدرس المدموج له صفحة معتمدة، فلا يُمنع */
export const tooShortForSearch = (c: Lesson) => !CONCEPT_CANONICAL[c.id] && lessonWords(c) < MIN_WORDS;
