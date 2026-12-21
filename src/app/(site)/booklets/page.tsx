// صفحة الملازم: قائمة الملازم الجاهزة للتحميل
import type { Metadata } from "next";
import { withOg } from "@/lib/og";
import { SITE_URL } from "@/lib/public-bank";
import { Crumbs } from "@/components/site/Blocks";
import { BookletMini } from "@/components/site/BookletActions";
import { BOOKLETS, SCHOOLS, shownTitle } from "@/lib/booklets";
import Link from "@/components/NoPrefetchLink";

export const metadata: Metadata = withOg({
  title: "الملازم | تربوي",
  description: "ملازم PDF مجانية في نظريات التعلم والإعداد التربوي، للتحميل والقراءة.",
  alternates: { canonical: `${SITE_URL}/booklets` },
});

export default function Booklets() {
  return (
    <div className="mx-auto max-w-4xl">
      <Crumbs items={[{ label: "الملازم" }]} />
      <h1 className="font-display text-[20px] font-extrabold leading-[1.4] text-[#14302A] sm:text-[24px]">الملازم</h1>
      {SCHOOLS.map((sc) => (
        <section key={sc.key} className="mt-8">
          <h2 className="font-display text-[18px] font-extrabold text-[#168477]">{sc.label}</h2>
          <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {BOOKLETS.filter((x) => x.school === sc.key).map((x) => { const b = { href: `/booklets/${x.id}`, cover: `/booklets/preview/${x.id}-01.webp`, t: x.title }; return (
          <div key={b.href} className="flex flex-col rounded-2xl border border-[#E2ECE6] bg-white p-3 text-center">
            <BookletMini id={x.id} />
            <Link href={b.href} className="mt-2 block overflow-hidden rounded-xl border border-[#E2ECE6]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.cover} alt={b.t} width={600} height={800} loading="lazy" className="aspect-[148/210] w-full object-contain" />
            </Link>
            <h3 className="mt-3 h-12 text-[14px] font-extrabold leading-6 text-[#14302A]"><Link href={b.href} className="hover:text-[#136F5C]">{shownTitle(b.t)}</Link></h3>
          </div>
        ); })}
      </div>
        </section>
      ))}
    </div>
  );
}
