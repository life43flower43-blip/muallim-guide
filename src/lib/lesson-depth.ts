// الشرح المعمّق للدروس. الدروس الجديدة لها موعد في content/lesson-release.json (بالتوقيت العالمي)،
// فلا يظهر شرحها إلا في بناء يجري بعد موعدها. الموقع يُبنى كل ساعتين، فتظهر خمسة دروس في كل مرة.
import depthData from "../../content/concept-depth.json";
import hiddenData from "../../content/hidden-sections.json";
import releaseData from "../../content/lesson-release.json";
import { CONCEPT_CANONICAL, MERGED_INTO, TOPIC_GROUPS } from "./concept-canonical";
import { publicBank } from "./public-bank";

const DEPTH = depthData as Record<string, { h: string; p: string }[]>;
/** أقسام تعيد فكرة ذُكرت في الدليل نفسه، فلا تُعرض فيه */
const HIDDEN = hiddenData as Record<string, string[]>;
const RELEASE = releaseData as Record<string, string>;

/** موعد لم يحن بعد */
const waiting = (id: string, now: number) => id in RELEASE && Date.parse(RELEASE[id]) > now;

export type LessonSection = { h: string; p: string; sub?: boolean; id?: string };

const ready = (id: string, now: number) => (waiting(id, now) ? [] : DEPTH[id] ?? []);

/** أوضح الأمثلة: المحدد (حوار أو رقم) قبل العام، والأطول قبل الأقصر، ولا مثال يبدأ كسابقه */
export function bestExamples(c: { example?: string; examples?: string[] }, limit: number): string[] {
  const all = (c.examples?.length ? c.examples : [c.example ?? ""]).filter(Boolean);
  const score = (e: string) => (/«/.test(e) ? 40 : 0) + (/[0-9٠-٩]|ثلاث|أربع|خمس|عشر|دقيقة|دقائق/.test(e) ? 25 : 0) + Math.min(e.length, 220) / 5;
  const starts = new Set<string>();
  return [...all].sort((a, b) => score(b) - score(a)).filter((e) => { const k = e.split(" ")[0]; return !starts.has(k) && !!starts.add(k); }).slice(0, limit);
}

/** أول الشرح: جملتان أو ثلاث تكفي للتعريف حين يكون للدرس أقسام تشرحه. لا يقطع جملة ولا تعدادًا (أولها، ثانيها…) */
export function lead(text: string, max = 55): string {
  const sentences = text.replace(/\n+/g, " ").split(/(?<=[.؟!])\s+/);
  const words = (t: string) => t.split(/\s+/).length;
  let out = sentences[0] ?? "";
  for (const p of sentences.slice(1)) {
    const listed = /^و?(ال)?(ثاني|ثالث|رابع|خامس|سادس|أخير)/.test(p);
    if (words(`${out} ${p}`) > (listed ? 150 : max)) break;
    out += ` ${p}`;
  }
  if (words(out) <= 120) return out;
  // جملة واحدة طويلة جدًّا: تُقطع عند الفاصلة المنقوطة
  const parts = out.split(/(?<=؛)\s+/);
  let cut = parts[0];
  for (const p of parts.slice(1)) {
    if (words(`${cut} ${p}`) > 120) break;
    cut += ` ${p}`;
  }
  return cut.replace(/؛\s*$/, ".");
}

/** درس مضموم إلى صفحة جامعة: تعريفه القصير ثم أقسامه. الشرح القديم كاملًا يظهر فقط حين لا أقسام له */
function memberSections(id: string, now: number, max: number): LessonSection[] {
  const c = publicBank().concepts.find((x) => x.id === id);
  if (!c) return [];
  const own = ready(id, now);
  return [{ id, h: c.title, p: own.length ? lead(c.explanation, max) : c.explanation }, ...own.map((x) => ({ ...x, sub: true }))];
}

export function lessonDepth(id: string, now = Date.now()): LessonSection[] {
  const short = build(id, now, 55);
  // دليل أقسامه قليلة: تعريفات أعضائه تُعرض أوفى
  return short.reduce((n, x) => n + x.p.split(/\s+/).length, 0) < 700 ? build(id, now, 110) : short;
}

function build(id: string, now: number, max: number): LessonSection[] {
  // الدرس المدموج في غيره يعرض شرحه القصير فقط، وأقسامه تظهر في الدرس المعتمد كي لا يتكرر النص
  if (CONCEPT_CANONICAL[id]) return [];
  const g = TOPIC_GROUPS[id];
  const inGroup = new Set(g?.members ?? []);
  const merged = (MERGED_INTO.get(id) ?? []).filter((x) => !inGroup.has(x));
  const same = new Set(g?.same ?? []);
  const seen = new Set<string>();
  return [
    ...[id, ...merged, ...(g?.members ?? []).filter((x) => same.has(x))].flatMap((x) => ready(x, now)),
    ...(g?.members ?? []).filter((x) => !same.has(x)).flatMap((x) => memberSections(x, now, max)),
  ].filter((x) => !seen.has(x.h) && !!seen.add(x.h) && !HIDDEN[id]?.includes(x.h));
}

/** يوم ظهور الشرح الجديد، لخريطة الموقع. لا قيمة له قبل الموعد */
export function lessonReleaseDay(id: string, now = Date.now()): string | undefined {
  return id in RELEASE && !waiting(id, now) ? RELEASE[id].slice(0, 10) : undefined;
}
