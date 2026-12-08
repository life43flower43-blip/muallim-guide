// بيانات مختصرة لخادم كلاودفلير (لا نظام ملفات هناك): ما تحتاجه منشورات تيليجرام وتذكيرات الإشعارات فقط
import { publicBank } from "@/lib/public-bank";
import schedule from "../../../../content/telegram-schedule.json";

export const dynamic = "force-static";

export function GET() {
  const b = publicBank();
  const course = new Map(b.concepts.map((c) => [c.id, c.courseId]));
  const wanted = new Set((schedule as { q1: string; q2: string }[]).flatMap((d) => [d.q1, d.q2]));
  // pickQuestions(1, …) لا يأخذ إلا من مجموعة المحور الأول، فتكفي أسئلته
  const questions = b.questions.filter(
    (q) => wanted.has(q.id) || (q.type === "mcq" && q.options.length >= 3 && !q.fixedOrder && course.get(q.conceptId) === "M1")
  );
  return Response.json({
    courses: b.courses,
    concepts: b.concepts.map((c) => ({ id: c.id, courseId: c.courseId, chapter: c.chapter, title: c.title, rule: c.rule, explanation: "" })),
    questions,
  });
}
