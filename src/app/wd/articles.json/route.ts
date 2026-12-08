// بيانات المقالات بلا نصوصها لخادم كلاودفلير، ومنها المجدولة فيُظهرها الخادم في يومها
import { everyArticle } from "@/lib/articles";

export const dynamic = "force-static";

export function GET() {
  return Response.json(everyArticle().map((a) => ({ ...a, body: "" })));
}
