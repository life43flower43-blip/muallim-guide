// قاعدة البيانات في خادم كلاودفلير: Prisma عبر محوّل Neon، وعميل جديد لكل طلب
// (اتصالات كلاودفلير لا تُشارك بين الطلبات)
import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { requestContext } from "./next-headers";

const fresh = () => new PrismaClient({ adapter: new PrismaNeon({ connectionString: process.env.DATABASE_URL }), log: ["error"] });
let outside: PrismaClient | null = null;

function current(): PrismaClient {
  const c = requestContext.getStore() as { db?: PrismaClient } | undefined;
  if (!c) return (outside ??= fresh());
  return (c.db ??= fresh());
}

export const db = new Proxy({} as PrismaClient, {
  get(_t, prop) {
    const client = current();
    const v = (client as unknown as Record<string | symbol, unknown>)[prop];
    return typeof v === "function" ? v.bind(client) : v;
  },
});
