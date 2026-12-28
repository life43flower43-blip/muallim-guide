// صفحة مقال تربوي: غلاف، وبيانات، ونص منسق، ووسوم، ومشاركة، ومقالات ذات صلة
import { topicForTag } from "@/lib/topics";
import LINKS from "@/lib/lesson-article-links.json";
import { ARTICLE_REFS } from "@/lib/article-refs";
import { REVIEWER, AUTHOR } from "@/lib/editorial";
import { remarkHindiDigits } from "@/lib/hindi-digits";
import type { Metadata } from "next";
import { withOg } from "@/lib/og";
import Link from "@/components/NoPrefetchLink";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Tag } from "lucide-react";
import { SITE_URL } from "@/lib/public-bank";
import { CAT_SLUGS, STANDALONE_CATS, allArticles, arDate, articleBySlug, articleCourse } from "@/lib/articles";
import { withInternalLinks } from "@/lib/internal-links";
import { courseMeta } from "@/lib/site-nav";
import { ad } from "@/lib/arabic";
import { MiniCover } from "@/components/site/Cover";
import { Crumbs, SectionTitle, ShareRow, WithSidebar, TelegramCard, GridCard, CardGrid } from "@/components/site/Blocks";
import HelpfulVote from "@/components/site/HelpfulVote";
import { publicBank } from "@/lib/public-bank";
import AdSlot from "@/components/site/AdSlot";
import { ARTICLE_COVERS } from "@/lib/article-covers";
import { ARTICLE_VIDEOS, YT_VIDEOS } from "@/lib/article-videos";
import ReadProgress from "@/components/site/ReadProgress";
import { withConceptLinks, conceptIdsInText } from "@/lib/concept-links";
import { articleQuiz, articleBooklet } from "@/lib/article-practice";
import dynamic from "next/dynamic";
const QuizRunner = dynamic(() => import("@/components/site/QuizRunner"));

// المقالات المجدولة تظهر في موعدها دون إعادة بناء
// التاريخ مع المنطقة الزمنية (توقيت مكة) كما تشترط جوجل في بيانات الفيديو
const withZone = (d: string) => (/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T00:00:00+03:00` : d);

export const revalidate = 3600;

export const dynamicParams = false;
export function generateStaticParams() {
  return allArticles().map((a) => ({ slug: a.slug }));
}

/** صورة المقال داخل النص بعد الفقرة الأولى، إن لم يكن في النص صورة أصلًا (فلا تتكرر الصورة في الصفحة) */
function withCoverInside(md: string, slug: string, title: string): string {
  if (md.includes("![") || !ARTICLE_COVERS.has(slug)) return md;
  const i = md.indexOf("\n\n");
  const img = `\n\n![${title}](/covers/${slug}.jpg)\n\n`;
  return i === -1 ? md + img : md.slice(0, i) + img + md.slice(i + 2);
}

export async function generateMetadata(args: Parameters<typeof _gm>[0]): Promise<Metadata> {
  return withOg(await _gm(args));
}

async function _gm({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = articleBySlug((await params).slug);
  if (!a) return {};
  const url = `${SITE_URL}/articles/${a.slug}`;
  return {
    // قالب واحد لكل المقالات: «العنوان | تربوي»
    title: (() => { const t = a.seoTitle ?? a.title; return t.length > 52 ? { absolute: t } : `${t} | تربوي`; })(),
    description: a.description,
    keywords: a.tags,
    alternates: { canonical: url },
    openGraph: { title: a.seoTitle ?? a.title, description: a.description, url, type: "article", locale: "ar_SA", siteName: "تربوي", publishedTime: a.date, modifiedTime: a.updated, tags: a.tags, images: [{ url: ARTICLE_COVERS.has(a.slug) ? `/covers/${a.slug}.jpg` : "/og.jpg" }] },
  };
}

/** أسئلة قسم «أسئلة شائعة» في المقال: **السؤال؟** ثم سطر الجواب — لبيانات FAQPage */
function faqOf(body: string): { q: string; a: string }[] {
  const m = body.split(/^## أسئلة شائعة\s*$/m)[1];
  if (!m) return [];
  const sec = m.split(/^## /m)[0];
  const out: { q: string; a: string }[] = [];
  const rx = /\*\*([^*\n]+؟)\*\*\s*\n([^\n]+(?:\n(?!\*\*|\n)[^\n]+)*)/g;
  for (let r = rx.exec(sec); r; r = rx.exec(sec)) out.push({ q: r[1].trim(), a: r[2].replace(/\*\*/g, "").trim() });
  return out;
}

const altNorm = (w: string) => w.replace(/^(وال|بال|لل|ال)/, "").replace(/[ًٌٍَُِّْ]/g, "");
const altToks = (s: string) => new Set(s.split(/[^ء-ي0-9]+/).map(altNorm).filter((w) => w.length >= 4));
/** النص البديل للصورة: إن لم يشترك في كلمة واحدة مع موضوع المقال (عنوانه ووسومه وعناوين أقسامه) يُستبدل بوصف عام للموضوع */
function altFor(alt: string, topic: Set<string>, head: string) {
  const a = alt.replace(/^رسم توضيحي:\s*/, "");
  const ok = [...altToks(a)].some((w) => topic.has(w));
  return ok ? alt : `رسم توضيحي لموضوع: ${head}`;
}

/** الوسوم العامة جدًا لا تصلح لموضوع بعينه، فتشير إلى قسم المقال */
const GENERIC_TAGS = new Set(["الطلاب", "الطالب", "المعلم", "المعلمين", "المعلمون", "التعليم", "الصف", "المدرسة", "الأسرة", "الأطفال", "الطفل"]);
function tagHref(tag: string, category: string) {
  const t = GENERIC_TAGS.has(tag) ? undefined : topicForTag(tag);
  return t ? `/topics/${t.slug}` : `/articles/c/${CAT_SLUGS[category] ?? "teaching"}`;
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = articleBySlug((await params).slug);
  if (!a) notFound();
  const course = articleCourse(a);
  const topicToks = altToks(`${a.title} ${a.tags.join(" ")} ${a.body.split("\n").filter((l) => l.startsWith("## ")).join(" ")}`);
  const headTitle = a.title.split(":")[0].trim();
  const heads = a.body.split("\n").filter((l) => l.startsWith("## ")).map((l) => l.slice(3).trim());
  let hi = 0;
  // مراجع المقال المكتوبة في نصّه تُغني عن القائمة القديمة، فلا تظهر قائمتان
  const ownRefs = a.body.split(/\n## المراجع\s*\n/)[1];
  const refs = ownRefs ? ownRefs.split("\n").filter((l) => l.startsWith("- ")).map((l) => l.slice(2).replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")) : ARTICLE_REFS[a.slug] ?? [];
  const path = `/articles/${a.slug}`;
  const all = allArticles();
  // ذات الصلة: الأكثر اشتراكًا في الوسوم، ثم التصنيف نفسه
  const others = all.filter((x) => x.slug !== a.slug);
  const score = (x: (typeof all)[number]) => x.tags.filter((t) => a.tags.includes(t)).length * 2 + (x.category === a.category ? 1 : 0);
  const related = [...others].sort((x, y) => score(y) - score(x) || y.date.localeCompare(x.date)).slice(0, 6);
  const sameCat = others.filter((x) => x.category === a.category && !related.includes(x)).slice(0, 6);
  // الدروس التي يذكرها المقال، ثم دروس من محوره إن قلّت
  const bank = publicBank();
  const byId = new Map(bank.concepts.map((c) => [c.id, c]));
  const lessonIds = conceptIdsInText(a.body, 6);
  const lessons = [...lessonIds.map((id) => byId.get(id)!).filter(Boolean), ...bank.concepts.filter((c) => c.courseId === course && !lessonIds.includes(c.id))].slice(0, 6);
  // ثلاثة أسئلة عن مفاهيم المقال نفسه، وملزمة صاحب النظرية إن وُجدت
  const quiz = articleQuiz(a.slug);
  const booklet = articleBooklet(a);
  // نص المقال يُقسم عند عنوان في منتصفه، ليوضع إعلان بين الجزأين
  const fullMd = withCoverInside(withConceptLinks(withInternalLinks(a, all)), a.slug, a.title);
  const h2At = [...fullMd.matchAll(/\n## /g)].map((m) => m.index!);
  // إعلان بعد كل ثلاثة أقسام من المقال
  const cuts = h2At.filter((_, i) => i > 0 && i % 3 === 0);
  const video = ARTICLE_VIDEOS[a.slug];
  const ytVideos = YT_VIDEOS[a.slug] ?? [];
  const parts = [0, ...cuts].map((at, i, arr) => fullMd.slice(at, arr[i + 1] ?? fullMd.length));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description: a.description,
      datePublished: a.date,
      dateModified: a.updated,
      ...(refs.length ? { citation: refs } : {}),
      inLanguage: "ar",
      keywords: a.tags.join("، "),
      articleSection: a.category,
      image: `${SITE_URL}${ARTICLE_COVERS.has(a.slug) ? `/covers/${a.slug}.jpg` : "/og.jpg"}`,
      author: AUTHOR.name
        ? { "@type": "Person", name: AUTHOR.name, ...(AUTHOR.role ? { jobTitle: AUTHOR.role } : {}), url: `${SITE_URL}/about` }
        : { "@type": "Organization", name: "تربوي", url: `${SITE_URL}/` },
      publisher: { "@type": "Organization", name: "تربوي", url: `${SITE_URL}/`, logo: { "@type": "ImageObject", url: `${SITE_URL}/icons/icon-512-v4.png` } },
      mainEntityOfPage: `${SITE_URL}${path}`,
    },
    ...(faqOf(a.body).length
      ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqOf(a.body).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }]
      : []),
    ...(video
      ? [{ "@context": "https://schema.org", "@type": "VideoObject", name: video.title, description: video.description, thumbnailUrl: `${SITE_URL}${video.poster}`, contentUrl: `${SITE_URL}${video.src}`, uploadDate: withZone(video.uploadDate), duration: video.duration, inLanguage: "ar" }]
      : []),
    ...ytVideos.map((y) => ({ "@context": "https://schema.org", "@type": "VideoObject", name: y.title, description: y.description, thumbnailUrl: `https://i.ytimg.com/vi/${y.id}/hqdefault.jpg`, embedUrl: `https://www.youtube-nocookie.com/embed/${y.id}`, uploadDate: withZone(y.uploadDate), duration: y.duration, inLanguage: "ar" })),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "المقالات", item: `${SITE_URL}/articles` },
        { "@type": "ListItem", position: 3, name: a.category, item: `${SITE_URL}/articles/c/${CAT_SLUGS[a.category] ?? "teaching"}` },
        { "@type": "ListItem", position: 4, name: a.title, item: `${SITE_URL}${path}` },
      ],
    },
  ];

  return (
    <WithSidebar>
      <ReadProgress color={courseMeta(course).color} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Crumbs items={[...(STANDALONE_CATS.has(a.category) ? [] : [{ href: "/articles", label: "مقالات تربوية" }]), { href: `/articles/c/${CAT_SLUGS[a.category] ?? "issues"}`, label: a.category }]} />

      <article className="overflow-hidden rounded-2xl border border-[#E2ECE6] bg-white">
        <div className="p-5 sm:p-8">
          <h1 className="font-display text-[clamp(22px,6vw,32px)] font-extrabold leading-[1.5] sm:text-[33px]">{a.title}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#6B8077]">
            <Link href={`/articles/c/${CAT_SLUGS[a.category] ?? "issues"}`} className="rounded-md px-2 py-0.5 font-bold text-white" style={{ background: courseMeta(course).color }}>{a.category}</Link>
            <span>{arDate(a.date)}</span>
            {a.updated !== a.date && <span>حُدّث {arDate(a.updated)}</span>}
            {a.reviewed && a.category === "الرخصة والتوظيف" && <span>آخر تدقيق للمعلومات: {arDate(a.reviewed)}</span>}
          </div>
          {AUTHOR.name && (
            <div className="mt-3 flex items-start gap-3 text-[13.5px] leading-6 text-[#4A6158]">
              {AUTHOR.photo && <img src={AUTHOR.photo} alt={AUTHOR.name} width={44} height={44} className="h-11 w-11 rounded-full object-cover" />}
              <p><Link href="/about" className="font-bold text-[#14302A] hover:underline">بقلم {AUTHOR.name}</Link>{AUTHOR.role ? `، ${AUTHOR.role}` : ""}{AUTHOR.bio ? `. ${AUTHOR.bio}` : ""}</p>
            </div>
          )}
          <p className="mt-3 border-s-4 ps-4 text-[17px] leading-8 text-[#3A5249]" style={{ borderColor: courseMeta(course).color }}>{a.description}</p>

          {heads.length > 2 && (
            <nav className="mt-6 rounded-2xl p-4" style={{ background: `${courseMeta(course).color}0F` }} aria-label="محتويات المقال">
              <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between font-display text-[16px] font-extrabold [&::-webkit-details-marker]:hidden" style={{ color: courseMeta(course).color }}>محتويات المقال<span aria-hidden className="text-[18px] transition-transform group-open:rotate-180">⌄</span></summary>
              <ol className="mt-2 space-y-1.5 text-[15px]">
                {heads.map((h, i) => (
                  <li key={h}><a href={`#s-${i + 1}`} className="block ps-6 leading-7 text-[#24403A] [text-indent:-1.5rem] hover:underline"><span className="font-bold" style={{ color: courseMeta(course).color }}>{ad(i + 1)}.</span>{" "}{h.replace(/^[0-9٠-٩]+\s*[.\-):،]\s*/, "")}</a></li>
                ))}
              </ol>
              </details>
            </nav>
          )}

          <AdSlot />

          <div id="article-body" className="mt-7 text-[17.5px] leading-[2.05] text-[#24403A] [&_h2]:mb-3 [&_h2]:mt-9 [&_h2]:font-display [&_h2]:text-[22px] [&_h2]:font-extrabold [&_h2]:leading-[1.5] [&_h2]:text-[#14302A] [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-[19px] [&_h3]:font-extrabold [&_h3]:text-[#14302A] [&_li]:mb-2 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:ps-6 [&_p]:my-4 [&_strong]:text-[#14302A] [&_ul]:my-4 [&_ul]:list-disc [&_ul]:ps-6 [&_li::marker]:text-[#136F5C] [&_a]:font-bold [&_a]:text-[#136F5C] [&_a]:underline [&_blockquote]:my-4 [&_blockquote]:rounded-xl [&_blockquote]:border-s-4 [&_blockquote]:border-[#136F5C] [&_blockquote]:bg-[#EEF5F1] [&_blockquote]:px-4 [&_blockquote]:py-1 [&_img]:my-6 [&_img]:h-auto [&_img]:w-full [&_img]:rounded-2xl">
            {parts.map((md, k) => (
              <div key={k}>
                {k === Math.ceil(parts.length / 2) && k > 0 && <AdSlot inArticle />}
                <ReactMarkdown remarkPlugins={[remarkGfm, remarkHindiDigits]} components={{ table: ({ children }) => <div className="md-table"><table>{children}</table></div>, h2: ({ children }) => <h2 id={`s-${++hi}`} className="scroll-mt-20">{children}</h2>, img: ({ src, alt }) => <img src={typeof src === "string" ? src : ""} alt={typeof src === "string" && src.startsWith("/article-images/") ? altFor(alt ?? "", topicToks, headTitle) : (alt ?? "")} loading="lazy" width={1200} height={typeof src === "string" && src.startsWith("/summaries/") ? 1500 : 675} /> }}>{md}</ReactMarkdown>
                {k === 0 && ytVideos.map((y) => (
                  <figure key={y.id} className="mx-auto my-8 max-w-[340px]">
                    <p className="mb-3 text-center font-display text-[18px] font-extrabold text-[#14302A]">شاهد الحل في دقيقة</p>
                    <iframe src={`https://www.youtube-nocookie.com/embed/${y.id}`} title={y.title} allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen className="aspect-[9/16] w-full rounded-2xl border border-[#C5E5DF] bg-[#fbfbf8]" />
                    <a href={`https://www.youtube.com/shorts/${y.id}`} target="_blank" rel="noopener noreferrer" className="mt-2 block text-center text-[13.5px] font-bold text-[#136F5C]">شاهده على يوتيوب</a>
                  </figure>
                ))}
                {k === 0 && video && (
                  <figure className="mx-auto my-8 max-w-[340px]">
                    <p className="mb-3 text-center font-display text-[18px] font-extrabold text-[#14302A]">سؤال محلول بالفيديو</p>
                    <video src={video.src} poster={video.poster} controls playsInline preload="metadata" width={720} height={1280} className="h-auto w-full rounded-2xl border border-[#C5E5DF] bg-[#fbfbf8]" />
                  </figure>
                )}
              </div>
            ))}
          </div>

          {a.slug === "license-faq" && (
            <section className="mt-8 rounded-2xl border border-[#C5E5DF] p-5">
              <h2 className="font-display text-[19px] font-extrabold text-[#14302A]">كل مقالات قسم الرخصة والتوظيف</h2>
              <ul className="mt-2 space-y-1.5">
                {all.filter((x) => x.category === "الرخصة والتوظيف" && x.slug !== a.slug).map((x) => (
                  <li key={x.slug}><Link href={`/articles/${x.slug}`} className="text-[15px] font-bold leading-7 text-[#136F5C] hover:underline">{x.title}</Link></li>
                ))}
              </ul>
            </section>
          )}

          {quiz.length > 0 && (
            <section className="mt-9">
              <h2 className="mb-3 font-display text-[21px] font-extrabold text-[#14302A]">اختبر فهمك</h2>
              <QuizRunner questions={quiz} title="اختبر فهمك" />
            </section>
          )}
          {booklet && (
            <Link href={`/booklets/${booklet.id}`} className="mt-5 block rounded-2xl border border-[#C5E5DF] bg-[#F7FAF8] p-5 hover:border-[#136F5C]">
              <span className="block font-display text-[18px] font-extrabold text-[#14302A]">{booklet.title}</span>
              <span className="mt-1 block text-[14.5px] leading-7 text-[#4A6158]">{booklet.short}</span>
              <span className="mt-2 block text-[14.5px] font-bold text-[#136F5C]">افتح الملزمة وحمّلها مجانًا</span>
            </Link>
          )}

          <HelpfulVote id={a.slug} />

          {/* المراجع ومن راجع المحتوى */}
          {!ownRefs && refs.length > 0 && (
            <section className="mt-8 rounded-2xl bg-[#F7FAF8] p-5">
              <h2 className="font-display text-[17px] font-extrabold text-[#14302A]">المراجع</h2>
              <ol className="mt-2 list-decimal space-y-1.5 ps-5 text-[13.5px] leading-7 text-[#4A6158]">
                {refs.map((r) => <li key={r} dir="auto" className="text-start">{r}</li>)}
              </ol>
            </section>
          )}
          <p className="mt-4 text-[13px] leading-7 text-[#6B8077]">
            {REVIEWER ? <>راجعه: {REVIEWER.name}، {REVIEWER.title}. </> : null}
            <Link href="/about#content-policy" className="font-bold text-[#136F5C]">كيف نعد المحتوى ونراجعه</Link>. لاحظت خطأ؟ <Link href="/contact" className="font-bold text-[#136F5C]">أخبرنا</Link>.
          </p>

          {a.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <Tag className="h-4 w-4 text-[#6B8077]" />
              {a.tags.map((t) => (
                <Link key={t} href={tagHref(t, a.category)} className="rounded-full bg-[#EEF5F1] px-3 py-1 text-[13px] font-bold text-[#136F5C] hover:bg-[#136F5C] hover:text-white">#{t}</Link>
              ))}
            </div>
          )}

          <div className="mt-6 border-t border-[#EEF3F0] pt-5"><ShareRow path={path} title={a.title} /></div>
          <TelegramCard className="mt-5" />

          <div className="mt-6 rounded-xl bg-[#136F5C] p-5 text-white">
            <p className="font-display text-[19px] font-extrabold">حوّل القراءة إلى استعداد</p>
            <p className="mt-1 text-[14px] leading-7 text-white/85">تدرّب على أسئلة بمستوى اختبارات المعلمين مع تفسير كل خيار، مجانًا.</p>
            <Link prefetch={false} href="/app" className="mt-3 inline-block rounded-xl bg-[#7C5CFF] px-5 py-2.5 font-bold text-white">ابدأ التدريب</Link>
          </div>
        </div>
      </article>

      {((LINKS.article as Record<string, { c: string; i: string; t: string }[]>)[a.slug] ?? []).length > 0 && (
        <section className="mt-8">
          <SectionTitle title="تدرّب على الموضوع" />
          <ul className="space-y-2">
            {(LINKS.article as Record<string, { c: string; i: string; t: string }[]>)[a.slug].map((l) => (
              <li key={l.i}><Link href={`/learn/${l.c}/${l.i}`} className="block rounded-xl border border-[#E2ECE6] px-4 py-3 font-bold leading-7 text-[#168477] hover:bg-[#F7FAF8]">{l.t} ←</Link></li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-8">
        <SectionTitle title="مقالات ذات صلة" more={{ href: "/articles", label: "كل المقالات" }} />
        <CardGrid>{related.map((r) => <GridCard key={r.slug} href={`/articles/${r.slug}`} id={r.slug} title={r.title} courseId={articleCourse(r)} badge={r.category} />)}</CardGrid>
      </section>

      {lessons.length > 0 && (
        <section className="mt-8">
          <SectionTitle title="دروس مرتبطة" more={{ href: "/learn", label: "كل المحاور" }} />
          <CardGrid>{lessons.map((c) => <GridCard key={c.id} href={`/learn/${c.courseId}/${c.id}`} id={c.id} title={c.title} courseId={c.courseId} badge={courseMeta(c.courseId).short} />)}</CardGrid>
        </section>
      )}

      <AdSlot multi />

      {sameCat.length > 0 && (
        <section className="mt-8">
          <SectionTitle title={`من تصنيف ${a.category}`} more={{ href: `/articles/c/${CAT_SLUGS[a.category] ?? "issues"}`, label: "كل مقالات التصنيف" }} />
          <CardGrid>{sameCat.map((r) => <GridCard key={r.slug} href={`/articles/${r.slug}`} id={r.slug} title={r.title} courseId={articleCourse(r)} badge={r.category} />)}</CardGrid>
        </section>
      )}
    </WithSidebar>
  );
}
