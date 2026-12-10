import { K, redis, hasDb, send, readJson, isAuthed } from "./_lib.js";

export default async function handler(req, res) {
  if (!hasDb) return send(res, 200, { content: null }); // sem banco, o site usa os textos padrão
  try {
    if (req.method === "GET") {
      return send(res, 200, { content: (await redis.get(K.content)) || null });
    }
    if (req.method === "PUT") {
      if (!(await isAuthed(req))) return send(res, 401, { error: "Sessão expirada. Entre de novo." });
      const { content } = readJson(req);
      if (!content || typeof content !== "object") return send(res, 400, { error: "Conteúdo inválido" });
      if (JSON.stringify(content).length > 900_000) return send(res, 413, { error: "Conteúdo grande demais" });
      await redis.set(K.content, content);
      return send(res, 200, { ok: true });
    }
    return send(res, 405, { error: "Método não permitido" });
  } catch (e) {
    return send(res, 500, { error: "Erro no servidor: " + e.message });
  }
}
