// بديل خفيف لـ next/server داخل خادم كلاودفلير: يكفي ما تستعمله مسارات /api
type CookieOpts = { httpOnly?: boolean; secure?: boolean; sameSite?: "lax" | "strict" | "none"; maxAge?: number; path?: string; expires?: Date; domain?: string };

export function serializeCookie(name: string, value: string, o: CookieOpts = {}) {
  let s = `${name}=${encodeURIComponent(value)}`;
  s += `; Path=${o.path ?? "/"}`;
  if (o.maxAge !== undefined) s += `; Max-Age=${Math.floor(o.maxAge)}`;
  if (o.expires) s += `; Expires=${o.expires.toUTCString()}`;
  if (o.domain) s += `; Domain=${o.domain}`;
  if (o.httpOnly) s += "; HttpOnly";
  if (o.secure) s += "; Secure";
  if (o.sameSite) s += `; SameSite=${o.sameSite[0].toUpperCase()}${o.sameSite.slice(1)}`;
  return s;
}

export function parseCookies(header: string | null): Map<string, string> {
  const m = new Map<string, string>();
  for (const part of (header ?? "").split(";")) {
    const i = part.indexOf("=");
    if (i < 1) continue;
    const k = part.slice(0, i).trim();
    if (!m.has(k)) {
      try { m.set(k, decodeURIComponent(part.slice(i + 1).trim())); } catch { m.set(k, part.slice(i + 1).trim()); }
    }
  }
  return m;
}

class ResponseCookies {
  constructor(private headers: Headers) {}
  set(name: string, value: string, opts?: CookieOpts) {
    this.headers.append("set-cookie", serializeCookie(name, value, opts));
    return this;
  }
  delete(name: string) {
    this.headers.append("set-cookie", serializeCookie(name, "", { maxAge: 0, expires: new Date(0) }));
    return this;
  }
}

export class NextResponse extends Response {
  readonly cookies: ResponseCookies;
  constructor(body?: BodyInit | null, init?: ResponseInit) {
    super(body, init);
    this.cookies = new ResponseCookies(this.headers);
  }
  static json(data: unknown, init?: ResponseInit) {
    const headers = new Headers(init?.headers);
    if (!headers.has("content-type")) headers.set("content-type", "application/json");
    return new NextResponse(JSON.stringify(data), { ...init, headers });
  }
  static redirect(url: string | URL, init?: number | ResponseInit) {
    const status = typeof init === "number" ? init : init?.status ?? 307;
    const headers = new Headers(typeof init === "object" ? init.headers : undefined);
    headers.set("location", String(url));
    return new NextResponse(null, { status, headers });
  }
  static next() {
    return new NextResponse(null);
  }
}

class RequestCookies {
  private m: Map<string, string>;
  constructor(header: string | null) { this.m = parseCookies(header); }
  get(name: string) { const v = this.m.get(name); return v === undefined ? undefined : { name, value: v }; }
  has(name: string) { return this.m.has(name); }
  getAll() { return [...this.m].map(([name, value]) => ({ name, value })); }
}

export class NextRequest extends Request {
  readonly nextUrl: URL;
  readonly cookies: RequestCookies;
  constructor(input: Request | string, init?: RequestInit) {
    super(input, init);
    this.nextUrl = new URL(this.url);
    this.cookies = new RequestCookies(this.headers.get("cookie"));
  }
}

export const after = (p: Promise<unknown> | (() => unknown)) => {
  const run = typeof p === "function" ? Promise.resolve().then(p) : p;
  (globalThis as { __waitUntil?: (p: Promise<unknown>) => void }).__waitUntil?.(run.catch(() => {}));
};
