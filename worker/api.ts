// خادم تربوي على كلاودفلير: الموقع ملفات ثابتة، وهذا الخادم يجيب /api فقط ويشغّل المهام المجدولة.
// يستعمل ملفات route.ts نفسها من src/app/api عبر بدائل خفيفة لـ next/server وnext/headers.
import { ROUTES } from "./routes.gen";
import { NextRequest } from "./shims/next-server";
import { requestContext } from "./shims/next-headers";
import { renderToString } from "react-dom/server";
import { createElement } from "react";
import Connect from "../src/app/connect/page";

type Env = { ASSETS: { fetch: (r: Request | string) => Promise<Response> } };
type G = { __bank?: unknown; __answers?: unknown; __articles?: unknown; __waitUntil?: (p: Promise<unknown>) => void };
const g = globalThis as G;

// بيانات تُحمَّل من الملفات الثابتة عند الحاجة فقط (لا نظام ملفات في كلاودفلير)
const NEEDS: [RegExp, (keyof G)[]][] = [
  [/^\/api\/(review|report|practice\/complete)$/, ["__answers"]],
  [/^\/(api\/push\/cron|connect)$/, ["__bank"]],
  [/^\/api\/(cron\/(telegram|digest)|social\/)/, ["__bank", "__articles"]],
];
const FILES: Record<string, string> = { __bank: "/wd/bank.json", __answers: "/wd/answers.json", __articles: "/wd/articles.json" };

async function preload(env: Env, path: string) {
  const keys = NEEDS.filter(([re]) => re.test(path)).flatMap(([, k]) => k);
  await Promise.all(
    keys.filter((k) => g[k] === undefined).map(async (k) => {
      const r = await env.ASSETS.fetch(new Request("https://assets.local" + FILES[k]));
      if (!r.ok) throw new Error(`تعذر تحميل ${FILES[k]}`);
      (g as Record<string, unknown>)[k] = await r.json();
    })
  );
}

let css: string | null = null;

/** صفحة /connect لصاحب الموقع: تُرسم هنا لأنها تقرأ قاعدة البيانات */
async function connectPage(request: Request, env: Env, url: URL) {
  if (css === null) {
    const html = await (await env.ASSETS.fetch(new Request("https://assets.local/404.html"))).text();
    css = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map((m) => `<link rel="stylesheet" href="${m[1]}">`).join("");
  }
  const ctx = { cookie: request.headers.get("cookie"), headers: request.headers, out: [] as string[] };
  const el = await requestContext.run(ctx, () => Connect({ searchParams: Promise.resolve(Object.fromEntries(url.searchParams)) }));
  const body = renderToString(createElement(() => el));
  return new Response(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>ربط المنصات | تربوي</title>${css}</head><body>${body}</body></html>`, {
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}

async function handle(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  if (path === "/connect") {
    await preload(env, path);
    return connectPage(request, env, url);
  }
  const mod = ROUTES[path];
  if (!mod) return Response.json({ error: "not_found" }, { status: 404 });
  const method = request.method === "HEAD" ? "GET" : request.method;
  const fn = mod[method] as ((req: NextRequest) => Promise<Response> | Response) | undefined;
  if (!fn) return Response.json({ error: "method_not_allowed" }, { status: 405 });
  await preload(env, path);

  const ctx = { cookie: request.headers.get("cookie"), headers: request.headers, out: [] as string[] };
  const res = await requestContext.run(ctx, () => fn(new NextRequest(request)));
  if (!ctx.out.length) return res;
  const out = new Response(res.body, res);
  for (const c of ctx.out) out.headers.append("set-cookie", c);
  return out;
}

// المهام المجدولة (كانت في vercel.json): كل موعد يستدعي مساره كما كان يفعل Vercel
const CRONS: Record<string, string[]> = {
  "30 5 * * *": ["/api/cron/telegram?slot=tip"],
  "30 9 * * *": ["/api/cron/telegram?slot=q1"],
  "30 13 * * *": ["/api/cron/telegram?slot=promo"],
  "30 17 * * *": ["/api/cron/telegram?slot=q2"],
  "17 7 * * 5": ["/api/cron/digest"],
  "0 6 * * *": ["/api/push/cron?slot=morning"],
  "0 11 * * *": ["/api/push/cron?slot=noon"],
  "0 16 * * *": ["/api/push/cron?slot=evening"],
};

const worker = {
  async fetch(request: Request, env: Env, ctx: { waitUntil: (p: Promise<unknown>) => void }) {
    g.__waitUntil = (p) => ctx.waitUntil(p);
    try {
      return await handle(request, env);
    } catch (e) {
      console.error(e);
      return Response.json({ error: "server_error" }, { status: 500 });
    }
  },
  async scheduled(event: { cron: string }, env: Env, ctx: { waitUntil: (p: Promise<unknown>) => void }) {
    g.__waitUntil = (p) => ctx.waitUntil(p);
    const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://tarbawye.com").replace(/\/$/, "");
    for (const p of CRONS[event.cron] ?? []) {
      const req = new Request(site + p, { headers: { authorization: `Bearer ${process.env.CRON_SECRET ?? ""}`, "user-agent": "cloudflare-cron" } });
      const res = await handle(req, env);
      console.log(event.cron, p, res.status, (await res.text()).slice(0, 300));
    }
  },
};

export default worker;
