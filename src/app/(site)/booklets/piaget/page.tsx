// صفحة ملزمة نظرية بياجيه
import type { Metadata } from "next";
import { withOg } from "@/lib/og";
import { SITE_URL } from "@/lib/public-bank";
import BookletView from "@/components/site/BookletView";

export const metadata: Metadata = withOg({
  title: "ملزمة نظرية بياجيه | تربوي",
  description: "ملزمة PDF مجانية عن نظرية النمو المعرفي لجان بياجيه: البنائية، والتمثل والمواءمة، والمراحل الأربع، وأسئلة مراجعة بمفتاح إجابات.",
  alternates: { canonical: `${SITE_URL}/booklets/piaget` },
});

export default function Page() {
  return <BookletView id="piaget" title="ملزمة نظرية بياجيه" pages={136} related={{ href: "/articles/piaget-stages", label: "مراحل بياجيه الأربع" }}
    desc="ملزمة من ١٣٦ صفحة تشرح نظرية النمو المعرفي: البنائية، والتمثل والمواءمة، والمراحل الأربع بأمثلة من البيت والصف. في آخرها ٦٧ سؤال مراجعة بمفتاح إجاباتها، تفيد في الاختبارات الجامعية واختبارات التوظيف." />;
}
