// الإجابات الصحيحة لخادم كلاودفلير، ليتحقق من الإجابات قبل منح الجواهر
import { publicBank } from "@/lib/public-bank";

export const dynamic = "force-static";

export function GET() {
  return Response.json(Object.fromEntries(publicBank().questions.map((q) => [q.id, q.correct])));
}
