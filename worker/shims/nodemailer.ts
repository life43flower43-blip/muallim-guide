// بديل nodemailer في خادم كلاودفلير: SMTP مباشر عبر مقابس كلاودفلير (Gmail على المنفذ 465)
import { connect } from "cloudflare:sockets";

type Mail = { from: string; to: string; subject: string; html: string; headers?: Record<string, string> };
type Opts = { host: string; port: number; auth: { user: string; pass: string } };

const b64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
const word = (s: string) => `=?UTF-8?B?${b64(s)}?=`;
const addr = (s: string) => {
  const m = s.match(/^(.*)<(.+)>$/);
  return m ? { name: m[1].trim(), email: m[2].trim() } : { name: "", email: s.trim() };
};

async function send(o: Opts, mail: Mail) {
  const sock = connect({ hostname: o.host, port: o.port }, { secureTransport: "on" });
  const w = sock.writable.getWriter();
  const r = sock.readable.getReader();
  const dec = new TextDecoder();
  let buf = "";
  const reply = async (): Promise<string> => {
    for (;;) {
      const lines = buf.split("\r\n");
      for (let i = 0; i < lines.length - 1; i++) {
        if (/^\d{3} /.test(lines[i])) {
          const out = lines.slice(0, i + 1).join("\n");
          buf = lines.slice(i + 1).join("\r\n");
          return out;
        }
      }
      const { value, done } = await r.read();
      if (done) throw new Error("SMTP: انقطع الاتصال");
      buf += dec.decode(value, { stream: true });
    }
  };
  const cmd = async (line: string | null, ok: number) => {
    if (line !== null) await w.write(new TextEncoder().encode(line + "\r\n"));
    const res = await reply();
    const code = Number(res.split("\n").pop()!.slice(0, 3));
    if (Math.floor(code / 100) !== Math.floor(ok / 100)) throw new Error(`SMTP ${res.split("\n").pop()}`);
    return res;
  };
  try {
    const from = addr(mail.from);
    await cmd(null, 220);
    await cmd("EHLO tarbawye.com", 250);
    await cmd(`AUTH PLAIN ${b64(`\0${o.auth.user}\0${o.auth.pass}`)}`, 235);
    await cmd(`MAIL FROM:<${from.email}>`, 250);
    await cmd(`RCPT TO:<${addr(mail.to).email}>`, 250);
    await cmd("DATA", 354);
    const body = b64(mail.html).replace(/.{76}/g, "$&\r\n");
    const head = [
      `From: ${from.name ? word(from.name) + " " : ""}<${from.email}>`,
      `To: <${addr(mail.to).email}>`,
      `Subject: ${word(mail.subject)}`,
      `Date: ${new Date().toUTCString()}`,
      `Message-ID: <${crypto.randomUUID()}@${from.email.split("@")[1]}>`,
      "MIME-Version: 1.0",
      "Content-Type: text/html; charset=UTF-8",
      "Content-Transfer-Encoding: base64",
      ...Object.entries(mail.headers ?? {}).map(([k, v]) => `${k}: ${v}`),
    ];
    await cmd(`${head.join("\r\n")}\r\n\r\n${body}\r\n.`, 250);
    await cmd("QUIT", 221).catch(() => {});
  } finally {
    await sock.close().catch(() => {});
  }
}

const nodemailer = {
  createTransport: (o: Opts) => ({ sendMail: (m: Mail) => send(o, m) }),
};
export default nodemailer;
