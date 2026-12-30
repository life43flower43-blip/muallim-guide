// خريطة الموقع العام: تصنيفات المقالات (المحاور) وأقسام التطبيق، مع صورة ولون لكل منها
import { lessonPath } from "@/lib/concept-canonical";
import { fairOrder } from "@/lib/fair";
import { publicBank, summary } from "@/lib/public-bank";
import type { Concept } from "@/lib/types";

export type CourseMeta = { short: string; img: string; color: string; about: string };

export const COURSE_META: Record<string, CourseMeta> = {
  M1: { short: "النمو", img: "/topics/M1.jpg", color: "#2E7D5B", about: "مراحل نمو الطالب الجسمي والعقلي والانفعالي والاجتماعي، وما يعنيه كل منها للمعلم داخل الصف." },
  M2: { short: "علم النفس التربوي", img: "/topics/M2.jpg", color: "#7A4E9C", about: "الدافعية والانفعالات والذكاء والفروق الفردية: الأسس النفسية التي يقوم عليها التعليم." },
  M3: { short: "التعلم", img: "/topics/M3.jpg", color: "#1F6FA8", about: "نظريات التعلم السلوكية والمعرفية والبنائية، وكيف يحفظ الطالب المعلومة ويسترجعها وينقلها." },
  M4: { short: "التقويم والقياس", img: "/topics/M4.jpg", color: "#B4532A", about: "أنواع التقويم، وبناء الاختبارات، والصدق والثبات، وتحليل الأسئلة وتفسير الدرجات." },
  M5: { short: "طرائق التدريس", img: "/topics/M5.jpg", color: "#136F5C", about: "استراتيجيات التدريس وإدارة الصف وتخطيط الدرس وأساليب طرح الأسئلة داخل الصف." },
  SE1: { short: "التربية الخاصة", img: "/topics/SE1.jpg", color: "#A0466B", about: "فئات ذوي الاحتياجات الخاصة، والتعليم الدامج، وتكييف التدريس والتقويم لكل طالب." },
  F1: { short: "أسس التربية", img: "/topics/F1.jpg", color: "#6B5B2E", about: "الأسس الفلسفية والاجتماعية للتربية، وأخلاقيات مهنة التعليم، وأدوار المعلم." },
  AI1: { short: "الذكاء الاصطناعي", img: "/topics/AI1.jpg", color: "#3A55A4", about: "استخدام أدوات الذكاء الاصطناعي في التعليم بوعي: الفرص والمخاطر والضوابط." },
  G1: { short: "المكتبة التربوية", img: "/topics/G1.jpg", color: "#4E6E3A", about: "مفاهيم تربوية عامة يحتاجها كل معلم، مجمّعة من مصادر الإعداد التربوي." },
  L1: { short: "القيادة المدرسية", img: "/topics/F1.jpg", color: "#0F766E", about: "أنماط القيادة المدرسية والإشراف التربوي: كيف يقود المدير والمعلم فريقه نحو تعلم أفضل، وما يسأل عنه اختبار رخصة القيادة المدرسية." },
  R1: { short: "السمات والاستدلال", img: "/topics/C1.jpg", color: "#4338CA", about: "اختبار السمات الشخصية والمهنية وأسئلة المواقف، والاستدلال المنطقي والمكاني بشرح خطوات الحل وأمثلة." },
  C1: { short: "المهارات", img: "/topics/C1.jpg", color: "#8A6A12", about: "مهارات المعلم العملية: التواصل، والعرض، والتعزيز، وتنويع المثيرات، وغلق الدرس." },
};

/** رمز مميز لكل محور، لا يتكرر */
export const COURSE_EMOJI: Record<string, string> = {
  M1: "🌱", M2: "🧠", M3: "💡", M4: "📊", M5: "🧑‍🏫", SE1: "🤝",
  F1: "🏛️", AI1: "🤖", G1: "📚", C1: "🛠️", L1: "🧭", R1: "🧩",
};

export const courseMeta = (id: string): CourseMeta => COURSE_META[id] ?? { short: id, img: "/home/concepts-v2.jpg", color: "#136F5C", about: "" };

/** أقسام التطبيق كما تُعرض في الموقع: لكل قسم صفحة تعريف ورابط يفتحه في التطبيق */
export type AppSection = { slug: string; open: string; title: string; img: string; lead: string; points: string[]; more?: string[] };

export const APP_SECTIONS: AppSection[] = [
  {
    slug: "exam-simulator", open: "examsim", title: "اختبار المحاكاة", img: "/topics/exam-simulator.jpg",
    lead: "اختبار كامل بأقسام وزمن محدد يحاكي اختبارات التوظيف والرخصة المهنية، ثم تقرير يبين أداءك في كل قسم.",
    points: ["أقسام موزعة على المحاور التربوية بأوزان قريبة من الاختبارات الرسمية", "مؤقت ظاهر، وخريطة للأسئلة، وإمكانية تمييز السؤال للعودة إليه", "تقرير بعد النهاية: نسبتك في كل قسم، وحد النجاح، وأين تحتاج مراجعة"],
  },
  {
    slug: "placement", open: "placement", title: "اختبر نفسك", img: "/topics/placement.jpg",
    lead: "اختبار قصير يحدد مستواك في كل محور، ويرتب لك من أين تبدأ المذاكرة.",
    points: ["أسئلة من كل المحاور في جلسة واحدة قصيرة", "نتيجة لكل محور بدل رقم واحد عام", "خطة تبدأ بالمحور الأضعف"],
    more: ["يضيع كثير من المتقدمين وقتًا في مراجعة ما يعرفونه أصلًا، ويؤجلون المحاور التي يضعفون فيها. والاختبار القصير يكشف ذلك مبكرًا، فتبدأ من الأضعف لا من الأحب إلى نفسك.", "وسبب نفع هذا الأسلوب أن الاسترجاع الذاتي أقوى في تثبيت المعلومة من إعادة القراءة، وأن معرفة مستواك الحقيقي تمنع الثقة الزائدة التي تنهار في الاختبار الفعلي.", "والأنفع أن تكرر الاختبار بعد أسابيع من المذاكرة لتقارن نتائجك، فتعرف أين تحسنت وأين ما زلت تحتاج جهدًا."],
  },
  {
    slug: "concepts", open: "learn", title: "المفاهيم التربوية", img: "/topics/concepts.jpg",
    lead: "أكثر من ألف وخمسمئة مفهوم تربوي، لكل مفهوم شرح مبسط وأمثلة من الصف وقاعدة تطبقها.",
    points: ["المفاهيم مرتبة في محاور وفصول كما في مقررات كليات التربية", "خريطة ذهنية لكل فصل، ومقاطع مصورة لأهم المفاهيم", "سؤال تدريبي بعد كل مفهوم مع تفسير كل خيار"],
  },
  {
    slug: "classroom-situations", open: "sim", title: "المواقف الصفية", img: "/topics/classroom-situations.jpg",
    lead: "مواقف حقيقية من الصف تختار فيها تصرفك، ثم ترى أثره على الطلاب والمفهوم التربوي الذي يفسره.",
    points: ["مواقف في إدارة الصف والتعامل مع الطلاب وأولياء الأمور", "لكل خيار نتيجة وتفسير، لا إجابة صحيحة فقط", "تدريب مباشر على أسئلة المواقف في اختبارات التوظيف"],
    more: ["أسئلة المواقف تقيس قدرة المعلم على اتخاذ القرار المناسب، لا حفظ التعريفات. ولذلك لا ينفع فيها الحفظ وحده، بل فهم المبدأ التربوي الذي يقف خلف أفضل تصرف.", "وتتكرر في هذه المواقف قواعد ثابتة: معالجة أصل المشكلة، وحفظ كرامة الطالب، والبدء بأقل تدخل ممكن، والالتزام بالنظام. وكلما تدربت على ربط كل موقف بالمفهوم الذي يفسره صار اختيارك أسرع وأدق.", "ويفيدك أن تقرأ تفسير كل خيار، حتى الخاطئ منه، فالخيار الذي بدا مقنعًا ثم تبين خطؤه هو أكثر ما يُفيد تصحيح فهمك."],
  },
  {
    slug: "teaching-skills", open: "lab", title: "مهارات التدريس", img: "/topics/teaching-skills.jpg",
    lead: "مختبر لمهارات المعلم العملية: التهيئة، وطرح الأسئلة، والتعزيز، وإدارة الوقت، وغلق الدرس.",
    points: ["تمارين قصيرة لكل مهارة", "أمثلة لما يقوله المعلم ويفعله داخل الصف", "أدوات للقياس والتقويم في المكان نفسه"],
  },
  {
    slug: "lesson-plan", open: "studio", title: "خطة الدرس", img: "/topics/lesson-plan.jpg",
    lead: "اكتب خطة درس كاملة خطوة بخطوة: الأهداف، والتهيئة، والأنشطة، والتقويم، والواجب.",
    points: ["صياغة أهداف سلوكية قابلة للقياس", "قوالب جاهزة لاستراتيجيات تدريس مختلفة", "حفظ خططك والرجوع إليها"],
  },
  {
    slug: "assessment-tools", open: "measure", title: "أدوات القياس والتقويم", img: "/topics/assessment-tools.jpg",
    lead: "أدوات يحتاجها المعلم في التقويم: جدول المواصفات، وسلم التقدير، وتحليل البدائل، وحساب الثبات.",
    points: ["جدول مواصفات يوزع الأسئلة على الأهداف والمحتوى", "سلم تقدير وقائمة رصد قابلة للتعديل", "حساب معاملات الصعوبة والتمييز والثبات"],
    more: ["يعتمد جودة التقويم على أدوات تُعدّ بعناية، وكثير من أخطاء الاختبارات المدرسية سببها غياب التخطيط: أسئلة لا تمثل المنهج، أو صعوبة غير مناسبة، أو تصحيح غير موضوعي.", "وجدول المواصفات يعالج الأول بتوزيع الأسئلة على المحتوى والأهداف. وسلم التقدير يعالج الثالث بتحويل الحكم على الأداء إلى معايير مكتوبة. وتحليل الصعوبة والتمييز يكشف الأسئلة التي لا تفرق بين الطلاب، فتعدلها أو تحذفها.", "ولكل أداة شروط استعمال، فلا تُغني إحداها عن غيرها، والمعلم الذي يفهم سبب كل أداة يحسن اختيارها بحسب الغرض."],
  },
  {
    slug: "mind-maps", open: "mind", title: "الخرائط الذهنية", img: "/topics/mind-maps.jpg",
    lead: "خريطة ذهنية لكل فصل تربط مفاهيمه ببعضها، مع مقاطع مصورة بصوت عربي لأهم النظريات.",
    points: ["مراجعة فصل كامل في دقائق", "روابط تنقلك من الخريطة إلى شرح المفهوم", "مقاطع قصيرة لنظريات بياجيه وماسلو وفيجوتسكي وغيرها"],
    more: ["الخريطة الذهنية تنظّم المعلومة في صورة مترابطة، وهذا يوافق طريقة عمل الذاكرة التي تخزن المفاهيم في شبكة علاقات لا في قوائم منفصلة. ولهذا تسهّل المراجعة السريعة ورؤية الصورة الكاملة للفصل.", "وسبب نفعها في الاختبار أن كثيرًا من الأسئلة تطلب التمييز بين مفاهيم متقاربة أو معرفة العلاقة بينها، والخريطة تُظهر ذلك مباشرة.", "والأفضل ألا تكتفي بقراءتها، بل حاول أن ترسمها من الذاكرة بعد المراجعة ثم قارنها، فتكشف ما نسيته وتثبّت ما عرفته."],
  },
  {
    slug: "misconceptions", open: "myths", title: "أخطاء تربوية شائعة", img: "/topics/misconceptions.jpg",
    lead: "أفكار منتشرة بين المعلمين والطلاب لا يدعمها البحث التربوي، مع التصحيح والدليل.",
    points: ["الخطأ الشائع، ثم ما يقوله البحث", "أمثلة توضح أثر الفكرة الخاطئة في الصف", "أسئلة تتحقق بها من فهمك"],
  },
  {
    slug: "flashcards", open: "flash", title: "البطاقات التعليمية", img: "/topics/flashcards.jpg",
    lead: "بطاقات للمراجعة السريعة: المفهوم على وجه، والتعريف على الوجه الآخر.",
    points: ["مراجعة في أي وقت ولو لدقيقتين", "تعيد عليك البطاقات التي نسيتها أكثر", "مرتبة بحسب المحور والفصل"],
  },
];

export const sectionBySlug = (slug: string) => APP_SECTIONS.find((s) => s.slug === slug);

/** تطبيع النص العربي للبحث: حذف التشكيل وتوحيد الألف والياء والتاء المربوطة */
export const normalizeAr = (t: string) =>
  t
    .replace(/[ً-ْـ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .toLowerCase();

export function searchConcepts(q: string, limit = 40): Concept[] {
  const words = normalizeAr(q).split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return [];
  const scored: { c: Concept; s: number }[] = [];
  for (const c of publicBank().concepts) {
    const title = normalizeAr(c.title);
    const body = normalizeAr(c.explanation);
    let s = 0;
    for (const w of words) {
      if (title.includes(w)) s += 5;
      else if (body.includes(w)) s += 1;
      else { s = 0; break; }
    }
    if (s > 0) scored.push({ c, s });
  }
  return scored.sort((a, b) => b.s - a.s).slice(0, limit).map((x) => x.c);
}

/** أحدث المقالات: آخر ما أضيف إلى البنك */
export const latestConcepts = (n = 6) => publicBank().concepts.slice(-n).reverse();

/** مقالات مختارة: موزعة على المحاور بانتظام */
export function pickedConcepts(n = 6): Concept[] {
  const all = publicBank().concepts;
  const step = Math.floor(all.length / n);
  return Array.from({ length: n }, (_, i) => all[i * step + 7]).filter(Boolean);
}

export const excerpt = (c: Concept, n = 130) => summary(c.explanation, n);

/** مدة القراءة بالدقائق */
export function readMinutes(c: Concept) {
  const words = [c.explanation, ...(c.examples ?? [c.example]), c.rule ?? ""].join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 180));
}

/** أسئلة اختيار من متعدد موزعة على المحاور، لنموذج الاختبار وسؤال اليوم في الموقع */
export type SiteQ = { id: string; q: string; options: string[]; correct: number; reason: string; course: string; href: string; concept: string };

export function pickQuestions(n: number, offset = 0): SiteQ[] {
  const b = publicBank();
  const byId = new Map(b.concepts.map((c) => [c.id, c]));
  const courses = ["M1", "M2", "M3", "M4", "M5", "SE1", "F1"];
  const pools = courses.map((cid) =>
    fairOrder(b.questions.filter((q) => q.type === "mcq" && q.options.length >= 3 && !q.fixedOrder && byId.get(q.conceptId)?.courseId === cid))
  );
  const out: SiteQ[] = [];
  for (let i = 0; out.length < n && i < 10000; i++) {
    const pool = pools[i % pools.length];
    if (!pool.length) continue;
    const q = pool[(Math.floor(i / pools.length) * 37 + offset * 13) % pool.length];
    if (out.some((x) => x.id === q.id)) continue;
    const c = byId.get(q.conceptId)!;
    out.push({
      id: q.id,
      q: q.question,
      options: q.options.map((o) => o.text),
      correct: q.options.findIndex((o) => o.isCorrect),
      reason: q.reason,
      course: courseMeta(c.courseId).short,
      href: lessonPath(c),
      concept: c.title,
    });
  }
  return out;
}
