// عرض ملزمة: عنوان ووصف وأزرار القراءة والتحميل، وتحتها ملازم ومقالات مشابهة
import Link from "@/components/NoPrefetchLink";
import BookletBody from "@/components/site/BookletBody";
import { Crumbs } from "@/components/site/Blocks";
import { BOOKLETS } from "@/lib/booklets";
import { articleBySlug, relatedArticles } from "@/lib/articles";

export default function BookletView({ id, title, desc, pages, related }: { id: string; title: string; desc: string; pages: number; related: { href: string; label: string } }) {
  const file = `/booklets/${id}-booklet.pdf`;
  const i = BOOKLETS.findIndex((b) => b.id === id);
  const others = Array.from({ length: 4 }, (_, k) => BOOKLETS[(i + 1 + k) % BOOKLETS.length]).filter((b) => b.id !== id);
  const slug = related.href.replace("/articles/", "");
  const first = articleBySlug(slug);
  const arts = [
    { href: related.href, label: first?.title ?? related.label },
    ...relatedArticles(title.replace(/^ملزمة\s+/, ""), 5).filter((a) => a.slug !== slug).map((a) => ({ href: `/articles/${a.slug}`, label: a.title })),
  ].slice(0, 4);
  return (
    <div id="top" className="mx-auto max-w-4xl">
      <Crumbs items={[{ href: "/learn/M3", label: "نظريات التعلم" }, { href: "/booklets", label: "الملازم" }, { label: title }]} />
      <div className="mt-2 flex flex-col items-center text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/booklets/preview/${id}-01.webp`} alt={title} width={600} height={800} className="w-56 rounded-xl border border-[#E2ECE6] shadow-sm sm:w-64" />
        <h1 className="mt-4 font-display text-[28px] font-extrabold leading-[1.4] text-[#14302A] sm:text-[34px]">{title}</h1>
        <p className="mt-2 text-[16px] leading-8 text-[#4A6158]">{desc}</p>
      </div>
      <BookletBody id={id} title={title} pages={pages} file={file} />

      <h2 className="mt-10 font-display text-[22px] font-extrabold text-[#14302A]">ملازم مشابهة</h2>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {others.map((b) => (
          <Link key={b.id} href={`/booklets/${b.id}`} className="block rounded-2xl border border-[#E2ECE6] bg-white p-2.5 text-center hover:border-[#168477]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/booklets/preview/${b.id}-01.webp`} alt={b.title} width={600} height={800} loading="lazy" className="mx-auto aspect-[148/210] w-full rounded-lg border border-[#E2ECE6] object-contain" />
            <span className="mt-2 block h-12 text-[14px] font-extrabold leading-6 text-[#14302A]">{b.title}</span>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 font-display text-[22px] font-extrabold text-[#14302A]">مقالات مشابهة</h2>
      <ul className="mt-3 space-y-2">
        {arts.map((a) => (
          <li key={a.href}>
            <Link href={a.href} className="block rounded-xl border border-[#E2ECE6] bg-white px-4 py-3 text-[16px] font-bold leading-7 text-[#168477] hover:border-[#168477]">{a.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
