// بنك الأسئلة لصفحات الموقع العامة (تُولَّد على الخادم وتفهرسها محركات البحث)
import { readFileSync } from "fs";
import path from "path";
import type { Concept, Question } from "@/lib/types";
import { asGuides } from "@/lib/concept-canonical";

type Bank = { courses: Record<string, string>; concepts: Concept[]; questions: Question[] };
let bank: Bank | null = null;

export function publicBank(): Bank {
  // في خادم كلاودفلير يُحمَّل بنك مختصر مسبقًا في __bank (لا نظام ملفات هناك)
  bank ??= (globalThis as { __bank?: Bank }).__bank ?? JSON.parse(readFileSync(path.join(process.cwd(), "public", "data", "qbank.json"), "utf8")) as Bank;
  return bank;
}

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://tarbawye.com")).replace(/\/$/, "");
export const SITE_NAME = "تربوي";
/** قناة تيليجرام العامة (يمكن تغييرها من NEXT_PUBLIC_TELEGRAM_URL) */
export const FACEBOOK_URL = process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/share/1CHdqGvYz5/";
export const YOUTUBE_URL = process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://www.youtube.com/@muallimedu-k3u";
export const TELEGRAM_URL = process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/MuallimExam";

export const chapterLabel = (ch: string) => ch.replace(/^[أ-ي]ـ?\.\s*/, "");

export function courseList() {
  const b = publicBank();
  return Object.entries(b.courses).map(([id, name]) => ({ id, name, concepts: b.concepts.filter((c) => c.courseId === id) }));
}

export function courseChapters(courseId: string) {
  const out: { chapter: string; concepts: Concept[] }[] = [];
  for (const c of publicBank().concepts) {
    if (c.courseId !== courseId) continue;
    const last = out[out.length - 1];
    const row = last && last.chapter === c.chapter ? last : out.find((r) => r.chapter === c.chapter);
    if (row) row.concepts.push(c);
    else out.push({ chapter: c.chapter, concepts: [c] });
  }
  // الدروس المضمومة تظهر مرة واحدة بصفحتها الجامعة، ولا يبقى فصل فارغ
  const seen = new Set<string>();
  return out
    .map((r) => ({ ...r, concepts: asGuides(r.concepts, publicBank().concepts).filter((c) => !seen.has(c.id) && !!seen.add(c.id)) }))
    .filter((r) => r.concepts.length > 0);
}

export const conceptQuestions = (id: string) => publicBank().questions.filter((q) => q.conceptId === id);

/** وصف قصير للصفحة من أول الشرح */
export const summary = (t: string, n = 155) => {
  const s = t.replace(/\s+/g, " ").trim();
  if (s.length <= n) return s;
  const cut = s.slice(0, s.lastIndexOf(" ", n)).replace(/[\s،؛:,;\-–—(«"]+$/, "");
  return cut;
};
