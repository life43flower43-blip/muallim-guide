// رابط الموقع دون تحميل مسبق: النسخة الثابتة على كلاودفلير لا تحتفظ بملفات التحميل المسبق (.txt)،
// فكان كل تحميل مسبق يسجل خطأ 404 في الكونسول. عند الضغط تُفتح الصفحة كاملة كالمعتاد.
import NextLink from "next/link";
import type { ComponentProps } from "react";

export default function Link(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}
