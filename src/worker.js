import { DurableObject } from "cloudflare:workers";

/**
 * Family sync API. One Durable Object holds one family's progress.
 * The family code is the only credential: 12 characters from a 31-letter alphabet (about 59 bits).
 * Objects are addressed by the SHA-256 of the code, so the code itself is never stored.
 */
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const CODE = /^[ABCDEFGHJKMNPQRSTUVWXYZ2-9]{12}$/;
const KEY = /^(profiles|prof_[a-z0-9-]{1,40})$/;
const MAX_BODY = 160 * 1024;
const MAX_DOCS = 13; // the profile list plus 12 children
const KEEP_MS = 400 * 24 * 60 * 60 * 1000; // removed after about 13 months without use

export class Family extends DurableObject {
  async create() {
    if (await this.ctx.storage.get("meta")) return false;
    await this.ctx.storage.put("meta", { rev: 0, created: Date.now() });
    await this.touch();
    return true;
  }
  async touch() {
    await this.ctx.storage.setAlarm(Date.now() + KEEP_MS);
  }
  async alarm() {
    await this.ctx.storage.deleteAll();
  }
  async read(since) {
    const meta = await this.ctx.storage.get("meta");
    if (!meta) return null;
    if (since === meta.rev) return { rev: meta.rev, same: true };
    const docs = {};
    for (const [k, v] of await this.ctx.storage.list({ prefix: "d:" })) docs[k.slice(2)] = v;
    return { rev: meta.rev, docs };
  }
  /** Compare-and-set: a writer that has not seen the newest copy gets it back and must merge first. */
  async write(key, base, data) {
    const meta = await this.ctx.storage.get("meta");
    if (!meta) return { status: 404 };
    const cur = await this.ctx.storage.get("d:" + key);
    if ((cur ? cur.ver : 0) !== base) return { status: 409, cur: cur || null, rev: meta.rev };
    if (!cur && (await this.ctx.storage.list({ prefix: "d:" })).size >= MAX_DOCS) return { status: 413 };
    const ver = base + 1, rev = meta.rev + 1;
    await this.ctx.storage.put({ ["d:" + key]: { ver, data }, meta: { ...meta, rev } });
    await this.touch();
    return { status: 200, ver, rev };
  }
  async wipe() {
    await this.ctx.storage.deleteAll();
    await this.ctx.storage.deleteAlarm();
  }
}

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" },
  });

function newCode() {
  let out = "";
  while (out.length < 12) {
    for (const b of crypto.getRandomValues(new Uint8Array(24))) {
      if (b < 248 && out.length < 12) out += ALPHABET[b % 31]; // 248 = 31 * 8, so no letter is favoured
    }
  }
  return out;
}

async function stubFor(env, code) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("hat-dau:" + code));
  return env.FAMILY.get(env.FAMILY.idFromName([...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("")));
}

async function api(req, env, url) {
  const ip = req.headers.get("cf-connecting-ip") || "local";
  const origin = req.headers.get("origin");
  if (req.method !== "GET" && origin && origin !== url.origin) return json({ error: "origin" }, 403);
  if (env.RL && !(await env.RL.limit({ key: ip })).success) return json({ error: "slow_down" }, 429);

  if (url.pathname === "/api/family" && req.method === "POST") {
    if (env.RL_NEW && !(await env.RL_NEW.limit({ key: ip })).success) return json({ error: "slow_down" }, 429);
    for (let i = 0; i < 3; i++) {
      const code = newCode();
      if (await (await stubFor(env, code)).create()) return json({ code });
    }
    return json({ error: "retry" }, 503);
  }

  const code = req.headers.get("x-family") || "";
  if (!CODE.test(code)) return json({ error: "code" }, 404);
  const fam = await stubFor(env, code);

  if (url.pathname === "/api/family" && req.method === "GET") {
    const since = url.searchParams.has("since") ? Number(url.searchParams.get("since")) : -1;
    const out = await fam.read(since);
    if (!out) {
      if (env.RL_NEW) await env.RL_NEW.limit({ key: ip });
      return json({ error: "code" }, 404);
    }
    return json(out);
  }
  if (url.pathname === "/api/family" && req.method === "DELETE") {
    await fam.wipe();
    return json({ ok: true });
  }
  if (url.pathname === "/api/family/doc" && req.method === "PUT") {
    const text = await req.text();
    if (text.length > MAX_BODY) return json({ error: "too_big" }, 413);
    let b;
    try { b = JSON.parse(text); } catch { return json({ error: "body" }, 400); }
    if (!b || !KEY.test(b.key) || !Number.isInteger(b.base) || b.base < 0 || typeof b.data !== "object" || !b.data || Array.isArray(b.data)) return json({ error: "body" }, 400);
    const { status, ...rest } = await fam.write(b.key, b.base, b.data);
    return json(rest, status);
  }
  return json({ error: "not_found" }, 404);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(req);
    try {
      return await api(req, env, url);
    } catch (e) {
      console.error(e && e.stack);
      return json({ error: "server" }, 500);
    }
  },
};
