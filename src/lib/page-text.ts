// أي صفحات الأقسام الأخرى نصها كافٍ لتظهر في البحث (تستعملها الصفحات نفسها وخريطة الموقع)
import comparisonDepth from "../../content/comparison-depth.json";
import type { Comparison } from "./comparisons";
import { enoughText } from "./enough-text";
import type { Problem } from "./site-problems";
import { topicBody, type Topic } from "./topics";

export const comparisonReady = (c: Comparison) => enoughText(c, (comparisonDepth as Record<string, unknown>)[c.slug]);
export const problemReady = (p: Problem) => enoughText(p.intro, p.startText, p.options, p.end);
export const topicReady = (t: Topic) => enoughText(t.intro, t.points, topicBody(t.slug));
