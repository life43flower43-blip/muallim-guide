import groups from "../../content/topic-groups.json";
import merged from "../../content/merged-lessons.json";

// دروس تتناول الموضوع نفسه: ضُم شرحها إلى صفحة واحدة، وعنوانها القديم يُحوَّل إليها تحويلًا دائمًا (scripts/redirects.mjs).
// المفتاح: الدرس المدموج، والقيمة: [محور الدرس المعتمد، رقمه]
export const CONCEPT_CANONICAL = { ...merged } as unknown as Record<string, [string, string]>;

/**
 * الموضوعات الكبيرة: دروس فرعية لموضوع واحد تُجمع في صفحة واحدة غنية (content/topic-groups.json).
 * course: محور الصفحة الجامعة، members: الدروس المضمومة، same: منها ما يكرر التعريف نفسه فلا يُعاد شرحه، title: عنوان الصفحة الجامعة إن احتاجت أوسع من عنوان درسها.
 */
type Group = { course: string; members: string[]; same: string[]; title?: string };
export const TOPIC_GROUPS = groups as Record<string, Group>;
for (const [anchor, g] of Object.entries(TOPIC_GROUPS)) for (const id of g.members) CONCEPT_CANONICAL[id] = [g.course, anchor];
// درس كان مدموجًا في درس انضم هو نفسه إلى صفحة أكبر: يشير مباشرة إلى الصفحة الأخيرة
for (const [from, [, to]] of Object.entries(CONCEPT_CANONICAL)) if (CONCEPT_CANONICAL[to]) CONCEPT_CANONICAL[from] = CONCEPT_CANONICAL[to];

/** عنوان صفحة الدرس: الدرس المضموم يفتح عند قسمه في الصفحة الجامعة */
export function lessonPath(c: { id: string; courseId: string }): string {
  const to = CONCEPT_CANONICAL[c.id];
  return to ? `/learn/${to[0]}/${to[1]}#${c.id}` : `/learn/${c.courseId}/${c.id}`;
}

/** قائمة دروس بلا تكرار: كل درس مضموم تحل محله صفحته الجامعة بعنوانها */
export function asGuides<T extends { id: string; title: string }>(list: T[], all: T[]): T[] {
  const byId = new Map(all.map((c) => [c.id, c]));
  const seen = new Set<string>();
  return list
    .map((c) => (CONCEPT_CANONICAL[c.id] ? byId.get(CONCEPT_CANONICAL[c.id][1]) : c))
    .filter((c): c is T => !!c && !seen.has(c.id) && !!seen.add(c.id))
    .map((c) => ({ ...c, title: topicTitle(c) }));
}

/** عنوان الصفحة الجامعة */
export const topicTitle = (c: { id: string; title: string }) => TOPIC_GROUPS[c.id]?.title ?? c.title;

/** الدروس المدموجة في كل درس معتمد */
export const MERGED_INTO = new Map<string, string[]>();
for (const [from, [, to]] of Object.entries(CONCEPT_CANONICAL)) MERGED_INTO.set(to, [...(MERGED_INTO.get(to) ?? []), from]);
