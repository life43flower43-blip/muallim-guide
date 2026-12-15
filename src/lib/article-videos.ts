// فيديوهات الأسئلة المحلولة المعروضة داخل المقالات (ملفاتها في public/videos)
export type ArticleVideo = { src: string; poster: string; title: string; description: string; uploadDate: string; duration: string };

export const ARTICLE_VIDEOS: Record<string, ArticleVideo> = {
  "negative-reinforcement": {
    src: "/videos/negative-reinforcement-q1.mp4",
    poster: "/videos/negative-reinforcement-q1.jpg",
    title: "سؤال محلول: تعزيز سلبي أم عقاب سلبي؟",
    description: "معلم وعد طلابه بإعفائهم من الواجب إذا أنهوا مهامهم في وقتها، فزاد التزامهم. ما المبدأ الذي طبّقه؟ الإجابة مع سبب خطأ كل خيار.",
    uploadDate: "2026-11-25",
    duration: "PT49S",
  },
  "zpd-scaffolding": {
    src: "/videos/zpd-scaffolding-q1.mp4",
    poster: "/videos/zpd-scaffolding-q1.jpg",
    title: "سؤال محلول: منطقة النمو القريبة عند فيجوتسكي",
    description: "طالبة لا تستطيع حل المسألة وحدها لكنها تحلها بمساعدة معلمتها. في أي منطقة تقع المهارة بحسب فيجوتسكي؟ الإجابة مع سبب خطأ كل خيار.",
    uploadDate: "2026-11-25",
    duration: "PT51S",
  },
  "bloom-taxonomy-revised": {
    src: "/videos/bloom-creating-q1.mp4",
    poster: "/videos/bloom-creating-q1.jpg",
    title: "سؤال محلول: تحليل أم إبداع في تصنيف بلوم؟",
    description: "طلبت معلمة من طالباتها تصميم تجربة جديدة تقيس أثر الضوء في نمو النبات. إلى أي مستوى في تصنيف بلوم المعدّل ينتمي الهدف؟ الإجابة مع سبب خطأ كل خيار.",
    uploadDate: "2026-12-08",
    duration: "PT45S",
  },
};

// فيديوهات يوتيوب القصيرة: «شاهد الحل في دقيقة» تظهر في نهاية المقال المناسب
export type YtVideo = { id: string; title: string; description: string; uploadDate: string; duration: string };

const YT_MANUAL: Record<string, YtVideo[]> = {
  "piaget-stages": [
    { id: "nidM52ZwJ3Y", title: "ينظّم طفل أشياء حسب اللون والحجم ويفكر بمنطق، فما مرحلته عند بياجيه؟", description: "سؤال محلول من أسئلة الرخصة المهنية: مرحلة العمليات المحسوسة عند بياجيه مع سبب خطأ كل خيار.", uploadDate: "2026-12-12", duration: "PT50S" },
  ],
  "maslow-hierarchy-classroom": [
    { id: "nbrvBxE28QM", title: "طالب جائع لا يستطيع التركيز، فأي حاجة عند ماسلو تُشبع أولًا؟", description: "سؤال محلول من أسئلة الرخصة المهنية: الحاجات الفسيولوجية في هرم ماسلو مع سبب خطأ كل خيار.", uploadDate: "2026-12-11", duration: "PT44S" },
  ],
  "skinner-operant-conditioning": [
    { id: "mLoQCQvIo4c", title: "منع معلم طالبًا من الخروج وقت الاستراحة بعد إزعاجه زملاءه، فما اسم هذا الإجراء؟", description: "سؤال محلول من أسئلة الرخصة المهنية: العقاب السلبي في الاشتراط الإجرائي مع سبب خطأ كل خيار.", uploadDate: "2026-12-11", duration: "PT44S" },
  ],
  "multiple-intelligences-gardner": [
    { id: "7VVOl1C-8_E", title: "طالب يحفظ الدرس إذا غنّاه بلحن، فأي ذكاء عند جاردنر يغلب عليه؟", description: "سؤال محلول من أسئلة الرخصة المهنية: الذكاء الموسيقي عند جاردنر مع سبب خطأ كل خيار.", uploadDate: "2026-12-11", duration: "PT47S" },
  ],
  "kohlberg-moral": [
    { id: "mFX4NjWR0BU", title: "لا يضرب طالب زميله خوفًا من عقاب المعلم، فما مرحلته عند كولبرج؟", description: "سؤال محلول من أسئلة الرخصة المهنية: مرحلة العقاب والطاعة عند كولبرج مع سبب خطأ كل خيار.", uploadDate: "2026-12-12", duration: "PT44S" },
  ],
  "erikson-stages": [
    { id: "JjRJlFMp5jg", title: "طفل ابتدائي ينجز واجباته ويفخر بنجاحه، فما صراعه عند إريكسون؟", description: "سؤال محلول من أسئلة الرخصة المهنية: صراع الاجتهاد مقابل الدونية عند إريكسون مع سبب خطأ كل خيار.", uploadDate: "2026-12-12", duration: "PT53S" },
  ],
  "bandura-social-learning": [
    { id: "VDh--4Dr-p0", title: "رأى طفل زميله يُكافأ على ترتيب أدواته فقلّده، فما نوع التعلم؟", description: "سؤال محلول من أسئلة الرخصة المهنية: التعلم بالملاحظة عند باندورا مع سبب خطأ كل خيار.", uploadDate: "2026-12-12", duration: "PT45S" },
  ],
  "pavlov-classical-conditioning": [
    { id: "Uwxm7auUSXk", title: "صار طالب يخاف من جرس الحصة لأنه ارتبط بالاختبارات، فما نوع التعلم؟", description: "سؤال محلول من أسئلة الرخصة المهنية: الاشتراط الكلاسيكي عند بافلوف مع سبب خطأ كل خيار.", uploadDate: "2026-12-12", duration: "PT52S" },
  ],
  "diagnostic-assessment": [
    { id: "IzPISmIz6tg", title: "اختبار قصير قبل بدء الوحدة لمعرفة مستوى الطلاب، فما نوع هذا التقويم؟", description: "سؤال محلول من أسئلة الرخصة المهنية: التقويم التشخيصي مع سبب خطأ كل خيار.", uploadDate: "2026-12-12", duration: "PT38S" },
  ],
  "intrinsic-motivation": [
    { id: "rsBi6bB035Y", title: "يقرأ طالب القصص كل مساء بدافع المتعة دون طلب أحد، فما نوع دافعيته؟", description: "سؤال محلول من أسئلة الرخصة المهنية: الدافعية الداخلية مع سبب خطأ كل خيار.", uploadDate: "2026-12-12", duration: "PT45S" },
  ],
};

// المرفوعة تلقائيًا (scripts/yt-site-videos.mjs) تُضاف إلى اليدوية دون تكرار
import AUTO from "./yt-auto-videos.json";
export const YT_VIDEOS: Record<string, YtVideo[]> = (() => {
  const out: Record<string, YtVideo[]> = {};
  for (const [slug, list] of Object.entries(YT_MANUAL)) out[slug] = [...list];
  for (const [slug, list] of Object.entries(AUTO as Record<string, YtVideo[]>)) {
    const cur = (out[slug] ||= []);
    for (const v of list) if (!cur.some((c) => c.id === v.id)) cur.push(v);
  }
  return out;
})();
