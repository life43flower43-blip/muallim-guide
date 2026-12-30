// الدروس التي ما زال نصها أقصر من أن يفيد الباحث تبقى مفتوحة للزائر، ولا تُعرض في بحث جوجل حتى تُوسَّع.
// الحساب آلي: حين يطول النص يعود الدرس إلى البحث وخريطة الموقع وحده.
import { CONCEPT_CANONICAL, TOPIC_GROUPS } from "./concept-canonical";
import { lessonDepth } from "./lesson-depth";

const MIN_WORDS = 500;
/** دروس ظهرت في بحث جوجل أكثر من غيرها (تقرير الأداء، ديسمبر 2026): تبقى في البحث وتُوسَّع أولًا */
const SEARCHED = new Set("D1651 C289 D1992 C495 C284 C563 NC021 D1964 C291 D1985 C093 N711 D1631 D1462 C086 D1452 C282 D1635 N705 D1683 D1668 D1663 C078 C561 D1999 G208 NC023 G209 D1320 D989 C127 D2034 D1919 D1405 C171 C028 NC009 D1464 C283 D925 C026 D1101 C110 NC036 C160 D1507 D1825 N702 D2097 N806 N107 D1301 D1661 C562 C260 C246 C497 C247 D1309 D1207 D1401 D1854 D1774 C301 C107 D1110 C258 G204 D1275 C177 D1689 D1435 D1211 D1228 C065 D1686 C178 NC037 C172 D1766 C169 C008 L114 G206 NC022 N408 C200 D1998 D1997 NC029 C259 D1790".split(" "));
type Lesson = { id: string; explanation: string; example?: string; examples?: string[] };
const words = (s = "") => s.split(/\s+/).filter(Boolean).length;

export function lessonWords(c: Lesson): number {
  const examples = c.examples?.length ? c.examples : [c.example ?? ""];
  return [c.explanation, ...examples, ...lessonDepth(c.id).map((x) => `${x.h} ${x.p}`)].reduce((n, x) => n + words(x), 0);
}

/** درس قصير لا يُعرض في البحث. الدرس المدموج له صفحة معتمدة، فلا يُمنع */
export const tooShortForSearch = (c: Lesson) => !CONCEPT_CANONICAL[c.id] && !TOPIC_GROUPS[c.id] && !SEARCHED.has(c.id) && lessonWords(c) < MIN_WORDS;
