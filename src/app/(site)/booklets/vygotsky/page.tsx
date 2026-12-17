// صفحة ملزمة النظرية الاجتماعية الثقافية
import type { Metadata } from "next";
import { withOg } from "@/lib/og";
import { SITE_URL } from "@/lib/public-bank";
import BookletView from "@/components/site/BookletView";

export const metadata: Metadata = withOg({
  title: "ملزمة النظرية الاجتماعية الثقافية | تربوي",
  description: "ملزمة PDF مجانية عن النظرية الاجتماعية الثقافية لفيجوتسكي: الاستدخال، والوساطة، واللغة والتفكير، ومنطقة النمو القريبة، والسقالات.",
  alternates: { canonical: `${SITE_URL}/booklets/vygotsky` },
});

export default function Page() {
  return <BookletView id="vygotsky" title="ملزمة النظرية الاجتماعية الثقافية" pages={122} related={{ href: "/articles/zpd-scaffolding", label: "منطقة النمو القريبة والسقالات" }}
    desc="ملزمة من ١٢٢ صفحة تشرح نظرية فيجوتسكي: المعرفة تبدأ بين الناس، والاستدخال، والوساطة بالأدوات والعلامات، واللغة والتفكير، ومنطقة النمو القريبة، والسقالات، بأمثلة من البيت والصف." />;
}
