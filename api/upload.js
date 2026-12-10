import crypto from "node:crypto";
import { put } from "@vercel/blob";
import { send, readRaw, isAuthed, hasDb } from "./_lib.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return send(res, 405, { error: "Método não permitido" });
  if (!hasDb) return send(res, 500, { error: "Banco de dados não conectado." });
  if (!process.env.BLOB_READ_WRITE_TOKEN) return send(res, 500, { error: "Vercel Blob não conectado ao projeto." });
  try {
    if (!(await isAuthed(req))) return send(res, 401, { error: "Sessão expirada. Entre de novo." });
    const type = String(req.headers["content-type"] || "");
    if (!type.startsWith("image/")) return send(res, 400, { error: "Envie uma imagem." });
    const buf = await readRaw(req);
    if (!buf.length) return send(res, 400, { error: "Arquivo vazio." });
    const ext = type.includes("png") ? "png" : type.includes("webp") ? "webp" : "jpg";
    const blob = await put(`fusao/${Date.now()}-${crypto.randomBytes(4).toString("hex")}.${ext}`, buf, {
      access: "public",
      contentType: type,
      addRandomSuffix: true,
    });
    return send(res, 200, { url: blob.url });
  } catch (e) {
    return send(res, 500, { error: "Erro ao enviar a foto: " + e.message });
  }
}
