import type { Metadata } from "next";
import { withOg } from "@/lib/og";
import Prose from "@/components/site/Prose";
import { SITE_URL } from "@/lib/public-bank";

export const metadata: Metadata = withOg({ title: "شروط الاستخدام | تربوي", description: "شروط استخدام منصة تربوي.", alternates: { canonical: `${SITE_URL}/terms` } });

export default function Terms() {
  return (
    <Prose title="شروط الاستخدام" intro="باستخدامك موقع تربوي وتطبيقه فأنت توافق على هذه الشروط." updated="أكتوبر ٢٠٢٦">
      <h2>المحتوى</h2>
      <p>المحتوى تعليمي للتدريب والاستذكار، ولا يغني عن المراجع المعتمدة في جامعتك أو الجهة المنظمة لاختبارك. نجتهد في دقته، ولا نضمن خلوه من الأخطاء.</p>
      <h2>الاستخدام المسموح</h2>
      <ul>
        <li>الاستخدام الشخصي للتعلم مسموح ومجاني.</li>
        <li>لا يجوز نسخ المحتوى أو إعادة نشره تجاريًا دون إذن مكتوب.</li>
        <li>لا يجوز التحايل على نظام الجواهر أو استخدام برامج آلية.</li>
      </ul>
      <h2>الحساب</h2>
      <p>أنت مسؤول عن حسابك في Google الذي تدخل به. ويمكنك حذف حسابك في أي وقت.</p>
      <h2>التعديل</h2>
      <p>قد نحدّث هذه الشروط، وننشر التاريخ الجديد في هذه الصفحة.</p>
    </Prose>
  );
}
