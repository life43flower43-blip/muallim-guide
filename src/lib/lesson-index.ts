// الدروس التي ما زال نصها أقصر من أن يفيد الباحث تبقى مفتوحة للزائر، ولا تُعرض في بحث جوجل حتى تُوسَّع.
// الحساب آلي: حين يطول النص يعود الدرس إلى البحث وخريطة الموقع وحده.
import { CONCEPT_CANONICAL } from "./concept-canonical";
import { MIN_WORDS } from "./enough-text";
import { lessonDepth } from "./lesson-depth";

type Lesson = { id: string; explanation: string; example?: string; examples?: string[] };
const words = (s = "") => s.split(/\s+/).filter(Boolean).length;

export function lessonWords(c: Lesson): number {
  const examples = c.examples?.length ? c.examples : [c.example ?? ""];
  return [c.explanation, ...examples, ...lessonDepth(c.id).map((x) => `${x.h} ${x.p}`)].reduce((n, x) => n + words(x), 0);
}

/** درس قصير لا يُعرض في البحث. الدرس المدموج له صفحة معتمدة، فلا يُمنع */
export const tooShortForSearch = (c: Lesson) => !CONCEPT_CANONICAL[c.id] && lessonWords(c) < MIN_WORDS;
