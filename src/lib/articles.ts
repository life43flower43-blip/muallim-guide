// مقالات الموقع المكتوبة (قضايا تربوية وتعليمية): تُقرأ من content/articles عند البناء
import { readFileSync, readdirSync } from "fs";
import path from "path";

export type Article = {
  slug: string;
  title: string;
  /** عنوان أقصر لنتائج البحث (≤ ٥٢ حرفًا)، والعنوان الكامل يبقى عنوان الصفحة H1 */
  seoTitle?: string;
  description: string;
  date: string;
  /** آخر تحديث فعلي للمحتوى، ويساوي تاريخ النشر إن لم يُحدَّث */
  updated: string;
  category: string;
  tags: string[];
  body: string;
  minutes: number;
};

const DIR = path.join(process.cwd(), "content", "articles");

/** تصنيفات المقالات، ولكل تصنيف محور يأخذ منه لونه */
export const ARTICLE_CATS: Record<string, string> = {
  "قضايا تربوية": "M5",
  "التدريس والتخطيط": "M5",
  "نظريات التعلم": "M3",
  "التقويم والقياس": "M4",
  "المذاكرة والاختبارات": "G1",
  "الصحة النفسية والسلوك": "M2",
  "علم النفس": "M2",
  "التعليم والتقنية": "AI1",
  "التربية الخاصة": "SE1",
};

/** روابط تصنيفات المقالات */
export const CAT_SLUGS: Record<string, string> = {
  "التدريس والتخطيط": "teaching",
  "نظريات التعلم": "learning-theories",
  "التقويم والقياس": "assessment",
  "المذاكرة والاختبارات": "exams",
  "الصحة النفسية والسلوك": "wellbeing",
  "علم النفس": "psychology",
  "التعليم والتقنية": "edtech",
  "التربية الخاصة": "special-education",
  "قضايا تربوية": "issues",
};
export const catBySlug = (slug: string) => Object.keys(CAT_SLUGS).find((k) => CAT_SLUGS[k] === slug);
/** التصنيفات التي فيها مقالات، مرتبة بعددها */
/** أقسام مستقلة عن المقالات التربوية: لها صفحتها ومسارها، ولا تظهر بين تصنيفات المقالات التربوية */
export const STANDALONE_CATS = new Set(["علم النفس"]);

export function allArticleCats() {
  const n = new Map<string, number>();
  for (const a of allArticles()) n.set(a.category, (n.get(a.category) ?? 0) + 1);
  return [...n.entries()].map(([name, count]) => ({ name, count, slug: CAT_SLUGS[name] ?? "issues" }));
}

export function articleCats() {
  const n = new Map<string, number>();
  for (const a of allArticles()) if (!STANDALONE_CATS.has(a.category)) n.set(a.category, (n.get(a.category) ?? 0) + 1);
  return [...n.entries()].sort((a, b) => b[1] - a[1]).map(([name, count]) => ({ name, count, slug: CAT_SLUGS[name] ?? "issues" }));
}

/** وسوم افتراضية للمقالات القديمة التي كُتبت دون وسوم */
const DEFAULT_TAGS: Record<string, string[]> = {
  "bandura-social-learning": ["باندورا", "التعلم الاجتماعي", "نظريات التعلم", "النمذجة"],
  "education-myths": ["خرافات تربوية", "البحث التربوي", "أنماط التعلم"],
  "first-year-classroom": ["إدارة الصف", "المعلم الجديد", "القواعد الصفية"],
  "formative-assessment-tools": ["التقويم البنائي", "التقويم", "استراتيجيات التدريس"],
  "license-exam-plan": ["الرخصة المهنية", "اختبار المعلمين", "خطة مذاكرة"],
  "negative-reinforcement": ["التعزيز السلبي", "التعزيز", "العقاب", "السلوكية"],
  "piaget-stages": ["بياجيه", "مراحل النمو", "النمو المعرفي"],
  "study-methods-research": ["طرق المذاكرة", "الاسترجاع", "التكرار المتباعد"],
  "teacher-interview": ["مقابلة المعلمين", "التوظيف", "اختبار المعلمين"],
  "validity-reliability": ["الصدق", "الثبات", "القياس", "الاختبارات"],
  "writing-mcq": ["الاختيار من متعدد", "بناء الاختبارات", "التقويم"],
  "writing-objectives": ["الأهداف السلوكية", "التخطيط للدرس", "تصنيف بلوم"],
  "zpd-scaffolding": ["فيجوتسكي", "منطقة النمو القريبة", "السقالات"],
};

function parse(slug: string, raw: string): Article {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta: Record<string, string> = {};
  const head = m ? m[1] : "";
  // صندوق التنبيه المكتوب بين سطرين ::: يُعرض اقتباسًا ملونًا
  const body = (m ? m[2] : raw)
    .trim()
    .replace(/^:::[ \t]*\n([\s\S]*?)\n\s*:::[ \t]*$/gm, (_, inner: string) =>
      inner.split("\n").filter((l) => l.trim()).map((l) => `> ${l}`).join("\n>\n"),
    );
  for (const line of head.split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  const tags = meta.tags ? meta.tags.split(/[،,]/).map((t) => t.trim()).filter(Boolean) : DEFAULT_TAGS[slug] ?? [];
  return {
    slug,
    title: meta.title ?? slug,
    seoTitle: meta.seoTitle || undefined,
    description: meta.description ?? "",
    date: meta.date ?? "",
    updated: meta.updated && meta.updated > (meta.date ?? "") ? meta.updated : meta.date ?? "",
    category: meta.category ?? "قضايا تربوية",
    tags,
    body,
    minutes: Math.max(2, Math.round(body.split(/\s+/).length / 180)),
  };
}

let cache: Article[] | null = null;

/** كل ملفات المقالات، ومنها المجدولة التي لم يحن موعدها */
export function everyArticle(): Article[] {
  // في خادم كلاودفلير تُحمَّل بيانات المقالات (بلا نصوصها) مسبقًا في __articles
  cache ??= (globalThis as { __articles?: Article[] }).__articles ?? readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parse(f.replace(/\.md$/, ""), readFileSync(path.join(DIR, f), "utf8")))
    .sort((a, b) => b.date.localeCompare(a.date));
  return cache;
}

/** تاريخ اليوم بتوقيت مكة، بصيغة YYYY-MM-DD */
export function todayISO() {
  // للمعاينة المحلية فقط: ARTICLES_PREVIEW_DATE=2027-02-01 يُظهر المجدولة حتى هذا التاريخ
  if (process.env.ARTICLES_PREVIEW_DATE) return process.env.ARTICLES_PREVIEW_DATE;
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Riyadh", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

/** المقالات المنشورة فقط، الأحدث أولًا. المقال المجدول يظهر وحده صباح يوم تاريخه (الصفحات تُحدَّث كل ساعة) */
export function allArticles(): Article[] {
  const today = todayISO();
  return everyArticle().filter((a) => a.date <= today);
}

export const articleBySlug = (slug: string) => allArticles().find((a) => a.slug === slug);
export const articleCourse = (a: Article) => ARTICLE_CATS[a.category] ?? "M5";

/** تاريخ عربي مقروء */
export function arDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("ar-u-nu-arab", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso + "T12:00:00Z"));
  } catch {
    return iso;
  }
}

const STOP = new Set(["كيف", "ماذا", "لماذا", "هل", "التي", "الذي", "على", "إلى", "عن", "في", "من", "مع", "أمثلة", "شرح", "مبسط", "مفهوم", "نظرية", "استراتيجية"]);
const norm = (w: string) => w.replace(/^(ال|وال|بال|لل)/, "").replace(/[ًٌٍَُِّْ]/g, "");
const toks = (s: string) => Array.from(new Set(s.split(/[^ء-ي0-9]+/).map(norm).filter((w) => w.length >= 4 && !STOP.has(w))));
let _idx: { a: Article; t: string[]; g: string[]; d: string }[] | null = null;

/** مقالات ذات صلة بمفهوم: تطابق كلمات عنوانه مع عناوين المقالات ووسومها، لروابط داخلية بين الدروس والمقالات */
export function relatedArticles(title: string, n = 3): Article[] {
  if (!_idx) _idx = allArticles().map((a) => ({ a, t: toks(a.title), g: toks(a.tags.join(" ")), d: a.description }));
  const k = toks(title);
  if (!k.length) return [];
  return _idx
    .map(({ a, t, g, d }) => ({ a, s: k.reduce((s, w) => s + (t.includes(w) ? 3 : 0) + (g.includes(w) ? 2 : 0) + (d.includes(w) ? 1 : 0), 0) }))
    .filter((x) => x.s >= 5)
    .sort((x, y) => y.s - x.s || y.a.date.localeCompare(x.a.date))
    .slice(0, n)
    .map((x) => x.a);
}
