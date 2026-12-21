// عرض ملزمة: عنوان ووصف وأزرار القراءة والتحميل، وتحتها ملازم مشابهة
import Link from "@/components/NoPrefetchLink";
import BookletBody from "@/components/site/BookletBody";
import { Crumbs } from "@/components/site/Blocks";
import { statSync } from "node:fs";
import path from "node:path";
import BookletShare from "@/components/site/BookletShare";
import { SITE_URL } from "@/lib/public-bank";
import QRCode from "qrcode";
import { BOOKLETS, SCHOOLS, bookletCode, shownTitle } from "@/lib/booklets";

const ar = (n: number | string) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]).replace(".", "٫");

export default async function BookletView({ id, title, desc, pages }: { id: string; title: string; desc: string; pages: number; related: { href: string; label: string } }) {
  const file = `/booklets/${id}-booklet.pdf`;
  const i = BOOKLETS.findIndex((b) => b.id === id);
  const school = SCHOOLS.find((x) => x.key === BOOKLETS[i]?.school)?.label ?? "";
  const bytes = statSync(path.join(process.cwd(), "public", file)).size;
  const sizeLabel = bytes >= 1048576 ? `${ar((bytes / 1048576).toFixed(1))} ميغابايت` : `${ar(Math.round(bytes / 1024))} كيلوبايت`;
  const pageUrl = `${SITE_URL}/booklets/${id}`;
  const qr = await QRCode.toString(pageUrl, { type: "svg", margin: 1, color: { dark: "#14302A", light: "#FFFFFF" } });
  const rows: [string, string][] = [
    ["التصنيف", "نظريات التعلم"],
    ["المدرسة", school],
    ["عدد الصفحات", ar(pages)],
    ["حجم الملف", sizeLabel],
    ["رمز الملزمة", bookletCode(id)],
    ["الناشر", "تربوي"],
  ];
  const others = Array.from({ length: 4 }, (_, k) => BOOKLETS[(i + 1 + k) % BOOKLETS.length]).filter((b) => b.id !== id);
  return (
    <div id="top" className="mx-auto max-w-4xl">
      <Crumbs items={[{ href: "/learn/M3", label: "نظريات التعلم" }, { href: "/booklets", label: "الملازم" }, { label: title }]} />
      <div className="mt-2 flex flex-col items-center text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/booklets/preview/${id}-01.webp`} alt={title} width={600} height={800} className="w-56 rounded-xl border border-[#E2ECE6] shadow-sm sm:w-64" />
        <h1 className="mt-4 font-display text-[28px] font-extrabold leading-[1.4] text-[#14302A] sm:text-[34px]">{shownTitle(title)}</h1>
        <p className="mt-2 text-[16px] leading-8 text-[#4A6158]">{desc}</p>
      </div>
      <BookletBody id={id} title={title} pages={pages} file={file}>
        <BookletShare url={pageUrl} title={title} cover={`${SITE_URL}/booklets/og/${id}.jpg`} qr={qr} />
        <dl className="mt-4 overflow-hidden rounded-2xl border border-[#E2ECE6] bg-white text-[15px]">
          {rows.map(([k, v], n) => (
            <div key={k} className={`flex items-center justify-between gap-3 px-4 py-3 ${n ? "border-t border-[#E2ECE6]" : ""}`}>
              <dt className="font-bold text-[#4A6158]">{k}</dt>
              <dd className="font-extrabold text-[#14302A]">{v}</dd>
            </div>
          ))}
        </dl>
      </BookletBody>

      <h2 className="mt-10 font-display text-[22px] font-extrabold text-[#14302A]">ملازم مشابهة</h2>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {others.map((b) => (
          <Link key={b.id} href={`/booklets/${b.id}`} className="block rounded-2xl border border-[#E2ECE6] bg-white p-2.5 text-center hover:border-[#168477]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/booklets/preview/${b.id}-01.webp`} alt={b.title} width={600} height={800} loading="lazy" className="mx-auto aspect-[148/210] w-full rounded-lg border border-[#E2ECE6] object-contain" />
            <span className="mt-2 block h-12 text-[14px] font-extrabold leading-6 text-[#14302A]">{shownTitle(b.title)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
