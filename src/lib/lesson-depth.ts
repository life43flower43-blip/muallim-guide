// الشرح المعمّق للدروس. الدروس الجديدة لها موعد في content/lesson-release.json (بالتوقيت العالمي)،
// فلا يظهر شرحها إلا في بناء يجري بعد موعدها. الموقع يُبنى كل ساعتين، فتظهر خمسة دروس في كل مرة.
import depthData from "../../content/concept-depth.json";
import releaseData from "../../content/lesson-release.json";

const DEPTH = depthData as Record<string, { h: string; p: string }[]>;
const RELEASE = releaseData as Record<string, string>;

/** موعد لم يحن بعد */
const waiting = (id: string, now: number) => id in RELEASE && Date.parse(RELEASE[id]) > now;

export function lessonDepth(id: string, now = Date.now()): { h: string; p: string }[] {
  return waiting(id, now) ? [] : DEPTH[id] ?? [];
}

/** يوم ظهور الشرح الجديد، لخريطة الموقع. لا قيمة له قبل الموعد */
export function lessonReleaseDay(id: string, now = Date.now()): string | undefined {
  return id in RELEASE && !waiting(id, now) ? RELEASE[id].slice(0, 10) : undefined;
}
