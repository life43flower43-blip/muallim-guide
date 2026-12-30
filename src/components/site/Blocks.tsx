// قطع الموقع المشتركة: بطاقة المقال، والشريط الجانبي، ومسار التنقل، وعنوان القسم، وأزرار المشاركة
import { lessonPath } from "@/lib/concept-canonical";
import Link from "@/components/NoPrefetchLink";
import { Search, Smartphone, ChevronLeft } from "lucide-react";
import type { Concept } from "@/lib/types";
import { chapterLabel, courseList, SITE_URL } from "@/lib/public-bank";
import { APP_SECTIONS, courseMeta, excerpt, pickedConcepts } from "@/lib/site-nav";
import { ad } from "@/lib/arabic";
import AdSlot from "./AdSlot";
import ShareBar from "./ShareBar";
import SearchBox from "./SearchBox";
import { Cover, MiniCover, photoFor } from "./Cover";
import { socialLinks } from "@/lib/social-links";
import { type Article, allArticles, arDate, articleCourse } from "@/lib/articles";

const href = (c: Concept) => lessonPath(c);

/** غلاف المقال: خاص بكل مقال (لون المحور، وزخرفة، وأيقونة الموضوع، والعنوان) */
export function Thumb({ c, className = "", compact = false }: { c: Concept; className?: string; compact?: boolean }) {
  return <Cover id={c.id} title={c.title} courseId={c.courseId} label={chapterLabel(c.chapter)} className={className} compact={compact} />;
}

export function CatBadge({ id }: { id: string }) {
  const m = courseMeta(id);
  return (
    <Link href={`/learn/${id}`} className="inline-block rounded-md px-2 py-0.5 text-[12px] font-bold text-white" style={{ background: m.color }}>
      {m.short}
    </Link>
  );
}

/** بطاقة مقال: صورة، ثم التصنيف، ثم العنوان والمقتطف */
export function PostCard({ c, big = false }: { c: Concept; big?: boolean }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[#E2ECE6] bg-white">
      <Link href={href(c)} tabIndex={-1} aria-hidden="true"><Thumb c={c} compact className={big ? "h-48 sm:h-64" : "h-36"} /></Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <CatBadge id={c.courseId} />
        </div>
        <h3 className={`mt-2 font-display font-bold leading-[1.55] text-[#14302A] ${big ? "text-[22px]" : "text-[17px]"}`}>
          <Link href={href(c)} className="hover:text-[#136F5C]">{c.title}</Link>
        </h3>
        <p className={`mt-1.5 leading-7 text-[#4D635A] ${big ? "line-clamp-3 text-[15px]" : "line-clamp-2 text-[14px]"}`}>{excerpt(c, big ? 220 : 130)}</p>
        <Link href={href(c)} className="mt-auto flex items-center gap-1 pt-3 text-[14px] font-bold text-[#136F5C]">اقرأ المزيد <ChevronLeft className="h-4 w-4" /></Link>
      </div>
    </article>
  );
}

/** سطر مقال أفقي: صورة صغيرة بجانب العنوان */
export function PostRow({ c, showExcerpt = false }: { c: Concept; showExcerpt?: boolean }) {
  return (
    <article className="flex gap-3">
      <Link href={href(c)} tabIndex={-1} aria-hidden="true" className="shrink-0"><MiniCover id={c.id} title={c.title} courseId={c.courseId} hint={c.chapter} className="h-[72px] w-[96px] rounded-xl" /></Link>
      <div className="min-w-0">
        <h3 className="line-clamp-2 text-[15px] font-bold leading-6 text-[#14302A]"><Link href={href(c)} className="hover:text-[#136F5C]">{c.title}</Link></h3>
        {showExcerpt && <p className="mt-1 line-clamp-2 text-[14px] leading-6 text-[#4D635A]">{excerpt(c, 120)}</p>}
      </div>
    </article>
  );
}

export function SectionTitle({ title, more, color = "#136F5C" }: { title: string; more?: { href: string; label: string }; color?: string }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3 border-b-2 border-[#E2ECE6]">
      <h2 className="-mb-0.5 flex items-center gap-2 border-b-2 pb-2 font-display text-[20px] font-extrabold text-[#14302A]" style={{ borderColor: color }}>
        <span className="h-3 w-3 rounded-full" style={{ background: color }} />
        {title}
      </h2>
      {more && <Link href={more.href} className="flex items-center gap-1 rounded-full px-3 py-1 text-[13px] font-bold" style={{ color, background: `${color}14` }}>{more.label} <ChevronLeft className="h-3.5 w-3.5" /></Link>}
    </div>
  );
}

export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav data-chrome aria-label="مسار التنقل" className="mb-5 flex flex-wrap items-center gap-1.5 text-[13px] text-[#6B8077]">
      <Link href="/" className="hover:text-[#136F5C]">الرئيسية</Link>
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <ChevronLeft className="h-3.5 w-3.5" />
          {it.href ? <Link href={it.href} className="hover:text-[#136F5C]">{it.label}</Link> : <span className="text-[#14302A]">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

function Widget({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-[#E2ECE6] bg-white p-4">
      <h2 className="mb-3 border-s-4 border-[#136F5C] ps-2.5 font-display text-[17px] font-extrabold text-[#14302A]">{title}</h2>
      {children}
    </section>
  );
}

const COURSE_EMO: Record<string, string> = {
  M1: "🌱", M2: "🧠", M3: "💡", M4: "📊", M5: "🧑‍🏫", SE1: "🤝", F1: "🏛️", AI1: "🤖", G1: "📚", C1: "🛠️", L1: "🧭", R1: "🧩",
};

/** الشريط الجانبي: بحث، والتطبيق، والتصنيفات، وأحدث المقالات، ومختارات */
/** lean: صفحات القراءة (المقال والمفهوم) لها روابطها الخاصة، فلا تتكرر فيها قوائم المقالات والمختارات نفسها */
export function Sidebar({ lean }: { lean?: boolean } = {}) {
  const courses = courseList().filter((c) => c.concepts.length > 0);
  return (
    <aside className="space-y-5">
      <Widget title="ابحث في الموقع">
        <SearchBox />
      </Widget>

      {!lean && (<section className="rounded-2xl bg-[#136F5C] p-5 text-white">
        <Smartphone className="h-7 w-7 text-[#A7F3D0]" />
        <h2 className="mt-2 font-display text-[19px] font-extrabold">تدرّب في تطبيق تربوي</h2>
        <p className="mt-1 text-[14px] leading-7 text-white/85">آلاف الأسئلة مع تفسير كل خيار، واختبارات محاكية، ومراجعة لأخطائك. مجانًا ومن المتصفح.</p>
        <Link prefetch={false} href="/tatbeeq" className="mt-3 inline-block rounded-xl bg-[#168477] px-5 py-2.5 text-[15px] font-bold text-white ring-2 ring-white/70">أضف تربوي إلى شاشتك</Link>
      </section>)}

      <Widget title="التصنيفات">
        {/* صف أفقي يُسحب: أيقونة واسم وعدد لكل محور */}
        <div className="no-scrollbar -mx-1 flex gap-2.5 overflow-x-auto px-1 pb-1">
          {courses.map((c) => (
            <Link key={c.id} href={`/learn/${c.id}`} className="flex shrink-0 items-center gap-2 rounded-2xl border border-[#E2ECE6] bg-white py-2 pe-3 ps-2 hover:border-[#136F5C]">
              <span className="flex h-10 w-10 items-center justify-center rounded-full text-[22px]" style={{ background: `${courseMeta(c.id).color}1A` }} aria-hidden="true">{COURSE_EMO[c.id] ?? "📚"}</span>
              <span className="whitespace-nowrap text-[14.5px] font-bold text-[#14302A]">{courseMeta(c.id).short}</span>
              <span className="rounded-full bg-[#EEF5F1] px-2 text-[12px] font-bold text-[#136F5C]">{ad(c.concepts.length)}</span>
            </Link>
          ))}
        </div>
      </Widget>


      {!lean && (<Widget title="أحدث المقالات">
        <div className="space-y-4">
          {allArticles().slice(0, 5).map((a) => (
            <article key={a.slug} className="flex gap-3">
              <Link href={`/articles/${a.slug}`} tabIndex={-1} aria-hidden="true" className="shrink-0"><MiniCover id={a.slug} title={a.title} courseId={articleCourse(a)} className="h-[72px] w-[96px] rounded-xl" /></Link>
              <div className="min-w-0">
                <h3 className="line-clamp-2 font-bold leading-6 text-[#14302A]"><Link href={`/articles/${a.slug}`} className="hover:text-[#136F5C]">{a.title}</Link></h3>
                <p className="mt-0.5 text-[12px] text-[#6B8077]">{arDate(a.date)}</p>
              </div>
            </article>
          ))}
        </div>
      </Widget>)}

      <Widget title="أقسام التطبيق">
        <ul className="flex flex-wrap gap-2">
          {APP_SECTIONS.map((s) => (
            <li key={s.slug}><Link href={`/sections/${s.slug}`} className="block rounded-lg border border-[#D4E3DA] px-3 py-1.5 text-[13px] font-bold text-[#1E3A32] hover:border-[#136F5C] hover:text-[#136F5C]">{s.title}</Link></li>
          ))}
        </ul>
      </Widget>

      {!lean && (<Widget title="مختارات للقراءة">
        <div className="space-y-4">{pickedConcepts(4).map((c) => <PostRow key={c.id} c={c} />)}</div>
      </Widget>)}

    </aside>
  );
}

/** صفحة بعمودين: المحتوى ثم الشريط الجانبي (تحته في الهاتف) */
/** بلا إعلانات في الشريط الجانبي لأنه روابط تنقل. noAds: صفحات القوائم (روابط بلا محتوى) لا إعلان فيها أصلًا، التزامًا بسياسة ناشري جوجل */
export function WithSidebar({ children, noAds, lean }: { children: React.ReactNode; noAds?: boolean; lean?: boolean }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="min-w-0">
        {children}
        {!noAds && <AdSlot />}
      </div>
      <div data-chrome className="contents"><Sidebar lean={lean} /></div>
    </div>
  );
}

export function ShareRow({ path, title }: { path: string; title: string }) {
  return <ShareBar url={`${SITE_URL}${path}`} title={title} />;
}

/** بطاقة مقال مكتوب (قضايا تربوية) */
export function ArticleCard({ a, wide = false }: { a: Article; wide?: boolean }) {
  return (
    <article className={`flex overflow-hidden rounded-2xl border border-[#E2ECE6] bg-white ${wide ? "flex-col sm:flex-row" : "flex-col"}`}>
      <Link href={`/articles/${a.slug}`} tabIndex={-1} aria-hidden="true" className={wide ? "sm:w-[46%] sm:shrink-0" : ""}>
        <Cover id={a.slug} title={a.title} courseId={articleCourse(a)} compact className={wide ? "h-44 sm:h-full sm:min-h-[220px]" : "h-36"} />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[12px] text-[#6B8077]">
          <span className="rounded-md px-2 py-0.5 font-bold text-white" style={{ background: courseMeta(articleCourse(a)).color }}>{a.category}</span>
          <span>{arDate(a.date)}</span>
        </div>
        <h3 className={`mt-2 font-display font-bold leading-[1.55] text-[#14302A] ${wide ? "text-[20px]" : "text-[17px]"}`}>
          <Link href={`/articles/${a.slug}`} className="hover:text-[#136F5C]">{a.title}</Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[14px] leading-7 text-[#4D635A]">{a.description}</p>
        <Link href={`/articles/${a.slug}`} className="mt-auto flex items-center gap-1 pt-3 text-[14px] font-bold text-[#136F5C]">اقرأ المقال <ChevronLeft className="h-4 w-4" /></Link>
      </div>
    </article>
  );
}

/** بطاقة صغيرة: غلاف ثم عنوان، تصلح لشبكة من عمودين في الهاتف */
export function Tile({ href, id, title, courseId, meta, card = false }: { href: string; id: string; title: string; courseId: string; label?: string; meta?: string; card?: boolean }) {
  // card: بطاقة عمودية للشرائط التي تُسحب جانبيًا. وبدونها: بطاقة أفقية، الصورة بجانب العنوان
  if (card)
    return (
      <Link href={href} className="group flex w-[68%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#E2ECE6] bg-white sm:w-auto">
        <span className="relative block">
          <MiniCover id={id} title={title} courseId={courseId} className="h-32 sm:h-36" />
          <span className="absolute inset-x-0 bottom-0 h-1.5" style={{ background: courseMeta(courseId).color }} />
        </span>
        <span className="flex flex-1 flex-col p-3">
          <span className="line-clamp-2 text-[15px] font-bold leading-6 text-[#14302A]">{title}</span>
          {meta && <span className="mt-auto flex items-center gap-1.5 pt-1.5 text-[12px] font-bold" style={{ color: courseMeta(courseId).color }}><span className="h-1.5 w-1.5 rounded-full bg-current" />{meta}</span>}
        </span>
      </Link>
    );
  return (
    <Link href={href} className="group flex items-stretch gap-3 overflow-hidden rounded-2xl border border-[#E2ECE6] bg-white p-2.5 transition hover:shadow-[0_0_0_2px_var(--c)]" style={{ ["--c" as string]: courseMeta(courseId).color }}>
      {photoFor(id) ? <MiniCover id={id} title={title} courseId={courseId} className="h-[84px] w-[104px] shrink-0 rounded-xl" /> : <span className="w-1 shrink-0 rounded-full" style={{ background: courseMeta(courseId).color }} />}
      <span className="flex min-w-0 flex-1 flex-col justify-center py-1.5">
        <span className="line-clamp-2 text-[15px] font-bold leading-6 text-[#14302A]">{title}</span>
        {meta && <span className="mt-1 flex items-center gap-1.5 text-[12px] font-bold" style={{ color: courseMeta(courseId).color }}><span className="h-1.5 w-1.5 rounded-full bg-current" />{meta}</span>}
      </span>
    </Link>
  );
}

/** بطاقة شبكة: الصورة في الأعلى وعليها شارة التصنيف بلون المحور، والعنوان تحتها (عمودان في الهاتف) */
export function GridCard({ href, id, title, courseId, badge }: { href: string; id: string; title: string; courseId: string; badge: string }) {
  const color = courseMeta(courseId).color;
  return (
    <Link href={href} className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2ECE6] bg-white transition hover:shadow-[0_0_0_2px_var(--c)]" style={{ ["--c" as string]: color }}>
      <span className="relative block">
        <MiniCover id={id} title={title} courseId={courseId} className="aspect-[16/10] w-full" />
        <span className="absolute end-1.5 top-1.5 max-w-[80%] truncate rounded-md px-1.5 py-px text-[10px] font-bold leading-[18px] text-white shadow-sm" style={{ background: color }}>{badge}</span>
      </span>
      <span className="block flex-1 p-2.5"><span className="line-clamp-3 text-[14.5px] font-bold leading-6 text-[#14302A]">{title}</span></span>
    </Link>
  );
}

/** شبكة بطاقات مقسمة إلى مجموعات من ست بطاقات. بلا إعلانات بينها: صفحات القوائم روابط، وسياسة أدسنس لا تحسب الروابط محتوى */
export function GridWithAds({ items, every = 6 }: { items: React.ReactNode[]; every?: number }) {
  const groups: React.ReactNode[][] = [];
  for (let i = 0; i < items.length; i += every) groups.push(items.slice(i, i + every));
  return (
    <div>
      {groups.map((g, i) => (
        <div key={i}>
          <div className={i > 0 ? "mt-3" : ""}><CardGrid>{g}</CardGrid></div>
        </div>
      ))}
    </div>
  );
}

/** شبكة بطاقات بعمودين في الهاتف وثلاثة في الشاشة الواسعة */
export function CardGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{children}</div>;
}

export const conceptTile = (c: Concept) => (
  <Tile key={c.id} href={href(c)} id={c.id} title={c.title} courseId={c.courseId} meta={courseMeta(c.courseId).short} />
);
export const conceptCard = (c: Concept) => (
  <Tile key={c.id} card href={href(c)} id={c.id} title={c.title} courseId={c.courseId} meta={courseMeta(c.courseId).short} />
);

/** رأس صفحة موحّد: خلفية متدرجة بلون القسم، وسطر صغير، وعنوان، ووصف */
export function PageHero({ title, sub, kicker, children }: { title: string; sub?: string; kicker?: string; color?: string; children?: React.ReactNode }) {
  // رأس موحد لكل صفحات الموقع: عنوان كبير ووصف على خلفية الصفحة، دون مربع ملون يختلف من صفحة لأخرى. لا إعلان تحته حتى لا يلتصق بأزرار التنقل
  return (
    <>
    <header className="rounded-2xl border border-[#D6E6DE] bg-gradient-to-l from-[#EEF5F1] to-white p-5 sm:p-7">
      <h1 className="font-display text-[26px] font-extrabold leading-[1.5] text-[#0E3B32] sm:text-[34px]">{title}</h1>
      {kicker && <p className="mt-2 text-[13.5px] font-bold text-[#136F5C]">{kicker}</p>}
      {sub && <p className="mt-2 max-w-3xl text-[15.5px] leading-8 text-[#5B7268]">{sub}</p>}
      {children}
    </header>
    </>
  );
}

/** قائمة مفاهيم مرقمة داخل بطاقة واحدة، كفهرس الدرس: رقم، عنوان، مدة القراءة */
export function ConceptList({ concepts, currentId, start = 1 }: { concepts: Concept[]; currentId?: string; start?: number }) {
  return (
    <ol className="divide-y divide-[#EEF3F0] overflow-hidden rounded-2xl border border-[#E2ECE6] bg-white">
      {concepts.map((c, i) => {
        const here = c.id === currentId;
        const color = courseMeta(c.courseId).color;
        const photo = photoFor(c.id);
        return (
          <li key={c.id}>
            <Link href={href(c)} aria-current={here ? "page" : undefined} className={`flex items-center gap-3 px-4 py-3.5 transition ${here ? "bg-[#EEF5F1]" : "hover:bg-[#F7FAF8]"}`}>
              {photo ? (
                <img src={photo} alt="" loading="lazy" className="h-12 w-16 shrink-0 rounded-lg object-cover" />
              ) : (
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[14px] font-extrabold" style={here ? { background: color, color: "#fff" } : { background: `${color}14`, color }}>{ad(start + i)}</span>
              )}
              <span className="min-w-0 flex-1">
                <span className="line-clamp-2 text-[15px] font-bold leading-6 text-[#14302A]">{c.title}</span>
                {here && <span className="mt-0.5 block text-[12px] text-[#6B8077]">تقرأ الآن</span>}
              </span>
              <ChevronLeft className="h-4 w-4 shrink-0 text-[#9AB0A6]" />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/** يقسم الشرح الطويل إلى فقرات قصيرة من جملتين أو ثلاث، ليسهل على العين */
export function paragraphs(text: string, max = 260): string[] {
  const out: string[] = [];
  for (const block of text.split(/\n+/)) {
    const sentences = block.split(/(?<=[.!؟?])\s+/).filter(Boolean);
    let cur = "";
    for (const sn of sentences) {
      if (cur && cur.length + sn.length > max) { out.push(cur); cur = sn; }
      else cur = cur ? `${cur} ${sn}` : sn;
    }
    if (cur) out.push(cur);
  }
  return out;
}

/** دعوة للانضمام إلى قناة تيليجرام: معلومة وسؤالان كل يوم */
const SOCIAL_COLOR: Record<string, string> = { telegram: "#229ED9", facebook: "#1877F2", linkedin: "#0A66C2", x: "#111827" };

export function TelegramCard({ className = "" }: { className?: string }) {
  // تابعنا: قناة تيليجرام وصفحة فيسبوك، معلومة وسؤالان كل يوم
  return (
    <div className={`flex items-center gap-2.5 rounded-xl border border-[#E2ECE6] bg-white px-3 py-2 ${className}`}>
      <span className="min-w-0 flex-1">
        <span className="block text-[14.5px] font-extrabold text-[#14302A]">تابعنا</span>
      </span>
      {socialLinks().filter((x) => x.id !== "site" && x.id !== "app").map((x) => (
        <a key={x.id} href={x.url} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-lg px-2.5 py-1.5 text-[13px] font-bold text-white" style={{ background: SOCIAL_COLOR[x.id] }}>{x.name}</a>
      ))}
    </div>
  );
}
