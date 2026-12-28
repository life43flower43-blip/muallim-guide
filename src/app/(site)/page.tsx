// الصفحة الرئيسية: ترحيب وبحث، وأحدث المقالات، وسؤال اليوم والاختبار، والمحاور، ومصادر التعلم، والتطبيق، وأسئلة شائعة
import type { Metadata } from "next";
import { withOg } from "@/lib/og";
import Link from "@/components/NoPrefetchLink";
import { AlertTriangle, BookOpenText, ChevronDown, FileQuestion, Layers, Library, Network, Scale, School, Search } from "lucide-react";
import { SITE_URL, chapterLabel, courseChapters, courseList, publicBank } from "@/lib/public-bank";
import { allArticles } from "@/lib/articles";
import { courseMeta, pickQuestions, COURSE_EMOJI } from "@/lib/site-nav";
import DailyQuestion from "@/components/site/DailyQuestion";
import SearchBox from "@/components/site/SearchBox";
import CatChips from "@/components/site/CatChips";
import { ArticleCard, CardGrid, GridCard, SectionTitle, TelegramCard } from "@/components/site/Blocks";
import AdSlot from "@/components/site/AdSlot";
import { RotateOne, Shuffle } from "@/components/site/Rotate";
import { articleCourse } from "@/lib/articles";
import { ad } from "@/lib/arabic";

// المقالات المجدولة تظهر في موعدها دون إعادة بناء
export const revalidate = 3600;

export const metadata: Metadata = withOg({
  title: "تربوي | دليل المعلم العربي: استراتيجيات التدريس والتقويم والرخصة المهنية",
  description:
    "موقع عربي مجاني للمعلمين وطلاب كليات التربية: مقالات تربوية، ومفاهيم مشروحة بأمثلة من الصف، وآلاف الأسئلة مع تفسير كل خيار، واختبارات محاكية، ومواقف صفية، وأدوات للقياس والتقويم.",
  alternates: { canonical: `${SITE_URL}/` },
});


const FAQ = [
  { q: "هل موقع تربوي مجاني؟", a: "نعم. المقالات والأسئلة والاختبارات المحاكية والأدوات كلها مجانية، ويمكنك أن تبدأ دون تسجيل." },
  { q: "لمن هذا الموقع؟", a: "لكل معلم يريد أن يطور تدريسه: استراتيجيات التعلم النشط، ومهارات التدريس، وإدارة الصف، والتقويم. ولطلاب كليات التربية، وللمتقدمين لاختبارات الرخصة المهنية والتوظيف في البلاد العربية." },
  { q: "هل يطابق الاختبار الرسمي في بلدي؟", a: "يغطي المحاور التربوية المشتركة في أغلب هذه الاختبارات، لكنه ليس الاختبار الرسمي. راجع دليل الاختبار في بلدك لمعرفة المحاور وأوزانها." },
  { q: "ما الفرق بين الموقع والتطبيق؟", a: "الموقع للقراءة: مقالات تربوية وشرح المفاهيم والمصطلحات. والتطبيق للتدريب: أسئلة مع التفسير، واختبارات بزمن، ومراجعة لأخطائك. يفتح التطبيق من المتصفح، ويمكن تثبيته على الهاتف." },
];

export default function Home() {
  const b = publicBank();
  const articles = allArticles();
  const courses = courseList().filter((c) => c.concepts.length > 0);
  const stats = [
    { icon: BookOpenText, v: ad(b.concepts.length), l: "مفهوم مشروح" },
    { icon: FileQuestion, v: ad(b.questions.length), l: "سؤال مع التفسير" },
    { icon: Layers, v: ad(articles.length), l: "مقالة تربوية" },
  ];

  return (
    <div className="space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />

      {/* الترحيب والبحث */}
      <section className="relative rounded-[28px] bg-[linear-gradient(135deg,#0E4F42,#136F5C_55%,#1F8A70)] px-5 py-9 text-white sm:px-10 sm:py-12">
<div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
        <svg className="absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden="true">
          <defs><pattern id="hero-dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2" fill="#fff" /></pattern></defs>
          <rect width="100%" height="100%" fill="url(#hero-dots)" />
        </svg>
        <span className="absolute -start-16 -top-16 h-56 w-56 rounded-full bg-white/10" aria-hidden="true" />
        </div>
        <div className="relative max-w-2xl">
          <h1 className="font-display text-[28px] font-extrabold leading-[1.45] sm:text-[40px]">كل ما يحتاجه المعلم العربي، في مكان واحد</h1>
          <p className="mt-2 inline-block rounded-full bg-white/15 px-3 py-1 text-[13px] font-bold">مجاني للمعلمين وطلاب كليات التربية</p>
          <p className="mt-3 text-[16px] leading-8 text-white/85 sm:text-[18px]">مقالات تربوية، ومفاهيم مشروحة بأمثلة من الصف، واستعداد حقيقي لاختبارات الرخصة المهنية والتوظيف.</p>
          <div className="relative z-30 mt-6 max-w-xl text-right"><SearchBox /></div>
          <div className="mt-5 hidden gap-3 sm:grid">
            <Link prefetch={false} href="/license-guide" className="flex h-[58px] w-full items-center justify-center rounded-2xl bg-white text-[19px] font-extrabold text-[#0E4F42] shadow-lg">أستعد للرخصة</Link>
            <Link prefetch={false} href="/articles/c/child-teen-psychology" className="flex h-[58px] w-full items-center justify-center rounded-2xl border-2 border-white/70 text-[19px] font-extrabold text-white hover:bg-white/10">علم النفس والأسرة</Link>
          </div>
          <div className="mt-6 hidden max-w-xl grid-cols-3 gap-2.5 sm:grid">
            {stats.map((x) => (
              <div key={x.l} className="rounded-2xl bg-white/12 px-2 py-3 text-center">
                <p className="font-display text-[22px] font-extrabold leading-8 text-white sm:text-[26px]">{x.v}</p>
                <p className="mt-0.5 text-[12.5px] font-bold leading-5 text-white/80">{x.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AdSlot />

      {/* أحدث المقالات */}
      <section>
        <SectionTitle title="أحدث المقالات" more={{ href: "/articles", label: "كل المقالات" }} />
        <div className="mb-4"><CatChips /></div>
        <div className="space-y-5">
          {/* مقال مميز مختلف في كل زيارة من أحدث ١٢ مقالًا، وبقية الشريط مخلوطة */}
          <RotateOne ids={articles.slice(0, 12).map((a) => a.slug)}>{articles.slice(0, 12).map((a) => <ArticleCard key={a.slug} a={a} wide />)}</RotateOne>
          <CardGrid><Shuffle show={8}>{articles.slice(0, 24).map((a) => <GridCard key={a.slug} href={`/articles/${a.slug}`} id={a.slug} title={a.title} courseId={articleCourse(a)} badge={a.category} />)}</Shuffle></CardGrid>
        </div>
      </section>

      <TelegramCard />

      {/* سؤال اليوم ونموذج الاختبار */}
      <section className="grid gap-5 lg:grid-cols-2">
        <div>
          <SectionTitle title="سؤال اليوم" />
          <DailyQuestion pool={pickQuestions(60, 3)} />
        </div>
        <div className="flex flex-col gap-4">
          <SectionTitle title="اختبر نفسك" more={{ href: "/practice-test", label: "ابدأ" }} />
          <Link href="/practice-test" className="group flex flex-1 flex-col justify-between rounded-2xl bg-[#136F5C] p-5 text-white">
            <span>
              <span className="block font-display text-[22px] font-extrabold">نموذج اختبار تربوي تفاعلي</span>
              <span className="mt-1 block text-[15px] leading-7 text-white/85">عشرون سؤالًا بمستوى اختبارات الرخصة والتوظيف، مع التصحيح والتفسير فورًا.</span>
            </span>
            <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-2.5 font-bold text-[#136F5C]">ابدأ النموذج</span>
          </Link>
          {/* أدوات الاستعداد للرخصة */}
          <ul className="divide-y divide-[#EEF3F0] overflow-hidden rounded-2xl border border-[#E2ECE6] bg-white">
            {[
              { href: "/weekly-test", t: "اختبار الأسبوع", d: "عشرون سؤالًا جديدة كل أحد" },
              { href: "/standards", t: "المعايير العشرة", d: "ما يقيسه الاختبار التربوي العام" },
              { href: "/license-calculator", t: "حاسبة مستوى الرخصة", d: "ممارس أم متقدم أم خبير؟" },
              { href: "/license-guide", t: "دليل الاستعداد للرخصة", d: "خطة المذاكرة والأسئلة الشائعة" },
            ].map((x) => (
              <li key={x.href}>
                <Link href={x.href} className="flex items-center gap-3 px-4 py-3 hover:bg-[#F7FAF8]">
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-[#14302A]">{x.t}</span>
                    <span className="block text-[13px] text-[#6B8077]">{x.d}</span>
                  </span>
                  <span className="text-[#136F5C]">←</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AdSlot />

      {/* المحاور: صندوق لكل محور بأيقونته، وتحته فصوله روابط */}
      <section>
        <SectionTitle title="تصفّح المحاور" more={{ href: "/learn", label: "كل المحاور" }} />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {courses.map((c) => {
            const m = courseMeta(c.id);
            const chs = courseChapters(c.id);
            return (
              <section key={c.id} className="overflow-hidden rounded-2xl border border-[#E2ECE6] bg-white">
                <Link href={`/learn/${c.id}`} className="flex items-center gap-3 border-b-2 px-4 py-3" style={{ borderColor: m.color }}>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[22px]" style={{ background: `${m.color}1A` }} aria-hidden="true">{COURSE_EMOJI[c.id] ?? "📘"}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[17px] font-extrabold text-[#14302A]">{m.short}</span>
                    <span className="block text-[12.5px] text-[#6B8077]">{ad(c.concepts.length)} مفهومًا</span>
                  </span>
                </Link>
                <ul className="px-4 py-2">
                  {chs.slice(0, 8).map((ch, i) => (
                    <li key={ch.chapter}><Link href={`/learn/${c.id}#ch-${i + 1}`} className="block py-1.5 text-[15px] text-[#24403A] hover:text-[#168477]">{chapterLabel(ch.chapter)}</Link></li>
                  ))}
                  {chs.length > 8 && <li><Link href={`/learn/${c.id}`} className="block py-1.5 text-[14px] font-bold" style={{ color: m.color }}>كل الفصول ←</Link></li>}
                </ul>
              </section>
            );
          })}
        </div>
      </section>

      {/* مصادر التعلم */}
      <section>
        <SectionTitle title="مصادر التعلم" />
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            { href: "/booklets", t: "المكتبة", d: "ملازم مجانية في نظريات التعلم، للقراءة والتحميل.", Icon: Library },
            { href: "/classroom-problems", t: "مشكلات صفية", d: "مواقف حقيقية: التصرف التقليدي وأثره، والتصرف الأفضل ولماذا ينجح.", Icon: School },
            { href: "/misconceptions", t: "مفاهيم خاطئة شائعة", d: "أفكار يتداولها المعلمون عن التعلم. صحيحة أم خاطئة؟", Icon: AlertTriangle },
            { href: "/comparisons", t: "مقارنات تربوية", d: "مفاهيم يكثر الخلط بينها جنبًا إلى جنب، مع مفتاح للتمييز.", Icon: Scale },
            { href: "/mind-maps", t: "خرائط ذهنية تفاعلية", d: "كل محور في خريطة تتفرع بالضغط، لمراجعة فصل كامل في دقائق.", Icon: Network },
            { href: "/glossary", t: "معجم المصطلحات", d: "المصطلحات التربوية مرتبة على حروف الهجاء، لكل منها شرح وأمثلة.", Icon: BookOpenText },
          ].map((x) => (
            <li key={x.href}>
              <Link href={x.href} className="flex h-full items-start gap-4 rounded-2xl border border-[#E2ECE6] bg-white p-4 hover:border-[#136F5C]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF5F1]"><x.Icon className="h-5 w-5 text-[#136F5C]" /></span>
                <span>
                  <span className="block font-extrabold text-[#14302A]">{x.t}</span>
                  <span className="mt-0.5 block text-[14px] leading-7 text-[#4D635A]">{x.d}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* التطبيق */}
      <section className="overflow-hidden rounded-[28px] bg-[#0E3B32] text-white">
        <div className="grid items-center gap-6 p-6 sm:p-9 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="text-[13px] font-bold text-[#A7F3D0]">تطبيق تربوي، مجاني</p>
            <h2 className="mt-2 font-display text-[24px] font-extrabold leading-[1.45] sm:text-[30px]">تدرّب كأنك في الاختبار</h2>
            <ul className="mt-3 space-y-1.5 text-[15px] leading-7 text-white/85">
              <li>آلاف الأسئلة مع تفسير كل خيار</li>
              <li>اختبار محاكاة بزمن حقيقي وتحليل لكل محور</li>
              <li>مراجعة أخطائك في موعدها حتى تثبت</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link prefetch={false} href="/app" className="inline-flex h-11 items-center rounded-xl bg-[#7C5CFF] px-5 font-bold text-white">ابدأ التدريب مجانًا</Link>
              <Link prefetch={false} href="/tatbeeq" className="inline-flex h-11 items-center rounded-xl border border-white/30 px-5 font-bold text-white">تعرّف على التطبيق</Link>
            </div>
          </div>
          <img src="/shots/home.jpg" alt="الشاشة الرئيسية في تطبيق تربوي" loading="lazy" className="mx-auto hidden w-56 rounded-[22px] border-4 border-white/10 md:block" />
        </div>
      </section>

      {/* أسئلة شائعة */}
      <section>
        <SectionTitle title="أسئلة شائعة" />
        <div className="divide-y divide-[#EEF3F0] overflow-hidden rounded-2xl border border-[#E2ECE6] bg-white">
          {FAQ.map((f) => (
            <details key={f.q} className="group px-5 py-4 open:bg-[#F7FAF8]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF5F1] text-[#136F5C] transition group-open:rotate-180 group-open:bg-[#136F5C] group-open:text-white">
                  <ChevronDown className="h-5 w-5" />
                </span>
              </summary>
              <p className="mt-3 leading-8 text-[#4D635A]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
