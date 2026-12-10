import { K, redis, hasDb, send, readJson, hashPass, checkPass, makeToken, isAuthed, allowAttempt } from "./_lib.js";

export default async function handler(req, res) {
  if (!hasDb) return send(res, 500, { error: "Banco de dados (Upstash) não conectado na Vercel." });
  try {
    const admin = await redis.get(K.admin);

    if (req.method === "GET") {
      return send(res, 200, { configured: Boolean(admin), valid: admin ? await isAuthed(req) : false });
    }
    if (req.method !== "POST") return send(res, 405, { error: "Método não permitido" });

    if (!(await allowAttempt(req))) return send(res, 429, { error: "Muitas tentativas. Aguarde 15 minutos." });
    const { action, user, pass } = readJson(req);
    const u = String(user || "").trim().toLowerCase();
    const p = String(pass || "");

    if (action === "setup") {
      if (admin) return send(res, 409, { error: "O acesso já foi criado." });
      if (u.length < 3) return send(res, 400, { error: "O usuário precisa ter pelo menos 3 caracteres." });
      if (p.length < 6) return send(res, 400, { error: "A senha precisa ter pelo menos 6 caracteres." });
      const { salt, hash } = hashPass(p);
      const rec = { user: u, salt, hash, created: Date.now() };
      const ok = await redis.set(K.admin, rec, { nx: true }); // só o 1º consegue criar
      if (!ok) return send(res, 409, { error: "O acesso já foi criado." });
      return send(res, 200, { token: await makeToken(rec) });
    }

    if (action === "login") {
      if (!admin || admin.user !== u || !checkPass(p, admin.salt, admin.hash)) {
        return send(res, 401, { error: "Usuário ou senha incorretos." });
      }
      return send(res, 200, { token: await makeToken(admin) });
    }
    return send(res, 400, { error: "Ação inválida" });
  } catch (e) {
    return send(res, 500, { error: "Erro no servidor: " + e.message });
  }
}
