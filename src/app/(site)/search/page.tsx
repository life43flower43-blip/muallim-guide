// نتائج البحث في الموقع: مقالات، ومفاهيم مجمعة بحسب المحور بألوانها، ومواقف صفية، ومفاهيم خاطئة
import type { Metadata } from "next";
import { Crumbs, WithSidebar } from "@/components/site/Blocks";
import SearchBox from "@/components/site/SearchBox";
import SearchResults from "./SearchResults";

export const metadata: Metadata = { title: "البحث | تربوي", robots: { index: false, follow: true } };

export default function SearchPage() {
  return (
    <WithSidebar noAds>
      <Crumbs items={[{ label: "البحث" }]} />
      <header className="relative z-20 border-b border-[#E2ECE6] pb-6">
        <h1 className="font-display text-[28px] font-extrabold leading-[1.45] text-[#14302A] sm:text-[34px]">ابحث في تربوي</h1>
        <div className="mt-4 text-right"><SearchBox /></div>
      </header>
      <SearchResults />
    </WithSidebar>
  );
}
