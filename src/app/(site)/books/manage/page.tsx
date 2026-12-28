import type { Metadata } from "next";
import BookManage from "@/components/books/BookManage";

export const metadata: Metadata = { title: "إدارة الكتاب | تربوي", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <div className="mx-auto max-w-lg">
      <h1 className="font-display text-[24px] font-extrabold text-[#14302A]">إدارة الكتاب</h1>
      <BookManage id="phrasal-verbs" />
    </div>
  );
}
