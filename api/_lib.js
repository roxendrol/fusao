import crypto from "node:crypto";
import { Redis } from "@upstash/redis";

// Funciona com as variáveis do Upstash (UPSTASH_REDIS_REST_*) ou do "KV" da Vercel (KV_REST_API_*)
const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
export const redis = new Redis({ url: url || "https://missing.invalid", token: token || "missing" });
export const hasDb = Boolean(url && token);

export const K = { admin: "fusao:admin", secret: "fusao:secret", content: "fusao:content" };

export const send = (res, status, data) => {
  res.setHeader("Cache-Control", "no-store");
  res.status(status).json(data);
};

export function readJson(req) {
  const b = req.body;
  if (!b) return {};
  if (typeof b === "string") {
    try {
      return JSON.parse(b);
    } catch {
      return {};
    }
  }
  return b;
}

export async function readRaw(req, max = 4_400_000) {
  const chunks = [];
  let size = 0;
  for await (const ch of req) {
    size += ch.length;
    if (size > max) throw new Error("Arquivo grande demais");
    chunks.push(ch);
  }
  return Buffer.concat(chunks);
}

/* ---------- senha ---------- */
export function hashPass(pass, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(pass, salt, 64).toString("hex");
  return { salt, hash };
}
export function checkPass(pass, salt, hash) {
  const a = Buffer.from(crypto.scryptSync(pass, salt, 64).toString("hex"));
  const b = Buffer.from(hash);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/* ---------- sessão (token assinado) ---------- */
async function getSecret() {
  let s = await redis.get(K.secret);
  if (!s) {
    await redis.set(K.secret, crypto.randomBytes(32).toString("hex"), { nx: true });
    s = await redis.get(K.secret);
  }
  return String(s);
}
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const mac = (secret, body) => crypto.createHmac("sha256", secret).update(body).digest("base64url");

export async function makeToken(admin) {
  const body = b64({ u: admin.user, v: admin.salt.slice(0, 12), exp: Date.now() + 30 * 86400_000 });
  return `${body}.${mac(await getSecret(), body)}`;
}

export async function isAuthed(req) {
  try {
    const t = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
    const [body, sig] = t.split(".");
    if (!body || !sig) return false;
    const good = mac(await getSecret(), body);
    if (sig.length !== good.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good))) return false;
    const p = JSON.parse(Buffer.from(body, "base64url").toString());
    if (p.exp < Date.now()) return false;
    const admin = await redis.get(K.admin);
    return Boolean(admin && admin.user === p.u && admin.salt.slice(0, 12) === p.v);
  } catch {
    return false;
  }
}

/* ---------- limite de tentativas ---------- */
export async function allowAttempt(req) {
  const ip = String(req.headers["x-forwarded-for"] || "x").split(",")[0].trim();
  const key = `fusao:rl:${ip}`;
  const n = await redis.incr(key);
  if (n === 1) await redis.expire(key, 900);
  return n <= 10;
}
