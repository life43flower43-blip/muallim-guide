// الشرح المعمّق للدروس. الدروس الجديدة لها موعد في content/lesson-release.json (بالتوقيت العالمي)،
// فلا يظهر شرحها إلا في بناء يجري بعد موعدها. الموقع يُبنى كل ساعتين، فتظهر خمسة دروس في كل مرة.
import depthData from "../../content/concept-depth.json";
import releaseData from "../../content/lesson-release.json";
import { CONCEPT_CANONICAL, MERGED_INTO, TOPIC_GROUPS } from "./concept-canonical";
import { publicBank } from "./public-bank";

const DEPTH = depthData as Record<string, { h: string; p: string }[]>;
const RELEASE = releaseData as Record<string, string>;

/** موعد لم يحن بعد */
const waiting = (id: string, now: number) => id in RELEASE && Date.parse(RELEASE[id]) > now;

export type LessonSection = { h: string; p: string; sub?: boolean };

const ready = (id: string, now: number) => (waiting(id, now) ? [] : DEPTH[id] ?? []);

/** درس مضموم إلى صفحة جامعة: عنوانه وشرحه ومثالان، ثم أقسامه تحته */
function memberSections(id: string, now: number): LessonSection[] {
  const c = publicBank().concepts.find((x) => x.id === id);
  if (!c) return [];
  const own = ready(id, now);
  const examples = (c.examples?.length ? c.examples : [c.example]).filter(Boolean).slice(0, 2);
  return [{ h: c.title, p: [c.explanation, ...examples.map((e) => `• ${e}`)].join("\n") }, ...own.map((x) => ({ ...x, sub: true }))];
}

export function lessonDepth(id: string, now = Date.now()): LessonSection[] {
  // الدرس المدموج في غيره يعرض شرحه القصير فقط، وأقسامه تظهر في الدرس المعتمد كي لا يتكرر النص
  if (CONCEPT_CANONICAL[id]) return [];
  const g = TOPIC_GROUPS[id];
  const inGroup = new Set(g?.members ?? []);
  const merged = (MERGED_INTO.get(id) ?? []).filter((x) => !inGroup.has(x));
  const same = new Set(g?.same ?? []);
  const seen = new Set<string>();
  return [
    ...[id, ...merged, ...(g?.members ?? []).filter((x) => same.has(x))].flatMap((x) => ready(x, now)),
    ...(g?.members ?? []).filter((x) => !same.has(x)).flatMap((x) => memberSections(x, now)),
  ].filter((x) => !seen.has(x.h) && !!seen.add(x.h));
}

/** يوم ظهور الشرح الجديد، لخريطة الموقع. لا قيمة له قبل الموعد */
export function lessonReleaseDay(id: string, now = Date.now()): string | undefined {
  return id in RELEASE && !waiting(id, now) ? RELEASE[id].slice(0, 10) : undefined;
}
