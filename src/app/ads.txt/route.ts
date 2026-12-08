import { ADSENSE_CLIENT } from "@/lib/ads";
// ملف ads.txt الذي يطلبه Google AdSense، يُبنى من معرّف الناشر في متغيرات البيئة
export const dynamic = "force-static";
export function GET() {
  const client = ADSENSE_CLIENT.replace(/^ca-/, "");
  const body = client ? `google.com, ${client}, DIRECT, f08c47fec0942fa0\n` : "";
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
}
