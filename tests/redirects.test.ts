// الصفحات المدموجة: كل عنوان قديم يُحوَّل مباشرة إلى دليل قائم، ولا رابط داخليًّا إلى عنوان محوَّل
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CONCEPT_CANONICAL, lessonPath } from "@/lib/concept-canonical";
import { courseChapters, courseList, publicBank } from "@/lib/public-bank";
import { COMPARISONS } from "@/lib/comparisons";
import { PROBLEMS } from "@/lib/site-problems";
import { comparisonPath, isFoldedComparison, isFoldedProblem, problemPath } from "@/lib/folded";

const rules = execFileSync("node", ["scripts/redirects.mjs", "--list"], { encoding: "utf8" }).trim().split("\n").map((l) => l.split(" "));
const from = new Map(rules as [string, string][]);
const pages = new Set([
  ...publicBank().concepts.filter((c) => !CONCEPT_CANONICAL[c.id]).map((c) => `/learn/${c.courseId}/${c.id}`),
  ...COMPARISONS.filter((c) => !isFoldedComparison(c.slug)).map((c) => `/comparisons/${c.slug}`),
  ...PROBLEMS.filter((p) => !isFoldedProblem(p.slug)).map((p) => `/classroom-problems/${p.slug}`),
]);
const page = (href: string) => href.split("#")[0];

describe("التحويلات الدائمة", () => {
  it("لا تكرار ولا سلاسل، وكل وجهة صفحة قائمة", () => {
    expect(from.size).toBe(rules.length);
    for (const [a, b] of from) {
      expect(pages.has(b), `${a} -> ${b}`).toBe(true);
      expect(pages.has(a), a).toBe(false);
    }
  });
  it("كل صفحة قديمة إما قائمة وإما محوَّلة", () => {
    const old = [
      ...publicBank().concepts.map((c) => `/learn/${c.courseId}/${c.id}`),
      ...COMPARISONS.map((c) => `/comparisons/${c.slug}`),
      ...PROBLEMS.map((p) => `/classroom-problems/${p.slug}`),
    ];
    expect(old.filter((u) => !pages.has(u) && !from.has(u))).toEqual([]);
  });
  it("الروابط الداخلية تذهب إلى الصفحة الأخيرة", () => {
    for (const c of publicBank().concepts) expect(pages.has(page(lessonPath(c))), c.id).toBe(true);
    for (const c of COMPARISONS) expect(pages.has(page(comparisonPath(c.slug))), c.slug).toBe(true);
    for (const p of PROBLEMS) expect(pages.has(page(problemPath(p.slug))), p.slug).toBe(true);
    for (const c of courseList()) for (const ch of courseChapters(c.id)) for (const x of ch.concepts) expect(pages.has(lessonPath(x)), x.id).toBe(true);
    const inArticles = readdirSync("content/articles").flatMap((f) => [...readFileSync(`content/articles/${f}`, "utf8").matchAll(/\]\((\/(?:learn|comparisons|classroom-problems)\/[^)#\s]+\/?[^)#\s]*)/g)].map((m) => m[1]));
    expect(inArticles.filter((u) => from.has(u))).toEqual([]);
  });
});
