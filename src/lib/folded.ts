// المقارنات والمواقف القصيرة ليست صفحات مستقلة: تُقرأ داخل دليل الموضوع (content/folded-pages.json)،
// وعنوانها القديم يُحوَّل إليه تحويلًا دائمًا (scripts/redirects.mjs). المفتاح: اسم الصفحة القديمة، والقيمة: رقم الدليل.
import folded from "../../content/folded-pages.json";
import comparisonDepth from "../../content/comparison-depth.json";
import { COMPARISONS, type Comparison } from "./comparisons";
import { publicBank } from "./public-bank";
import { PROBLEMS, type Problem } from "./site-problems";

const F = folded as { comparisons: Record<string, string>; problems: Record<string, string> };
const DEPTH = comparisonDepth as Record<string, { d: { h: string; p: string }[] }>;

const guide = (id: string | undefined, part: string) => {
  const c = id ? publicBank().concepts.find((x) => x.id === id) : undefined;
  return c ? `/learn/${c.courseId}/${c.id}#${part}` : undefined;
};

export const isFoldedComparison = (slug: string) => slug in F.comparisons;
export const isFoldedProblem = (slug: string) => slug in F.problems;
export const comparisonPath = (slug: string) => guide(F.comparisons[slug], slug) ?? `/comparisons/${slug}`;
export const problemPath = (slug: string) => guide(F.problems[slug], slug) ?? `/classroom-problems/${slug}`;

export const comparisonsIn = (id: string): (Comparison & { more: { h: string; p: string }[] })[] =>
  COMPARISONS.filter((c) => F.comparisons[c.slug] === id).map((c) => ({ ...c, more: DEPTH[c.slug]?.d ?? [] }));
export const problemsIn = (id: string): Problem[] => PROBLEMS.filter((p) => F.problems[p.slug] === id);
