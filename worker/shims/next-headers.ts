// بديل next/headers: كوكي الطلب الحالي، وما يُضبط منها يُضاف إلى الرد
import { AsyncLocalStorage } from "node:async_hooks";
import { parseCookies, serializeCookie } from "./next-server";

type Ctx = { cookie: string | null; headers: Headers; out: string[] };
export const requestContext = new AsyncLocalStorage<Ctx>();

const ctx = () => {
  const c = requestContext.getStore();
  if (!c) throw new Error("cookies() خارج طلب");
  return c;
};

export async function cookies() {
  const c = ctx();
  const m = parseCookies(c.cookie);
  return {
    get: (name: string) => (m.has(name) ? { name, value: m.get(name)! } : undefined),
    has: (name: string) => m.has(name),
    getAll: () => [...m].map(([name, value]) => ({ name, value })),
    set: (name: string, value: string, opts?: Parameters<typeof serializeCookie>[2]) => {
      m.set(name, value);
      c.out.push(serializeCookie(name, value, opts));
    },
    delete: (name: string) => {
      m.delete(name);
      c.out.push(serializeCookie(name, "", { maxAge: 0, expires: new Date(0) }));
    },
  };
}

export async function headers() {
  return ctx().headers;
}
