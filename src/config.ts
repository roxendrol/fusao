// ============================================================
//  VALORES PADRÃO — depois de publicado, tudo isso é editado
//  pelo painel em /admin (rodapé do site). Aqui é só o "plano B".
// ============================================================

// WhatsApp: somente números, com DDI + DDD.
export const WHATSAPP_NUMBER = "5551995056087";

export const INSTAGRAM_HANDLE = "@fusaomoveisplanejados";
export const INSTAGRAM_URL = "https://www.instagram.com/fusaomoveisplanejados/";

export const BRAND = "Fusão Móveis Planejados";

/** Aceita "51 99505-6087" ou "5551995056087" e devolve só dígitos com 55. */
export const normPhone = (n: string) => {
  const d = (n || "").replace(/\D/g, "");
  return d.length === 10 || d.length === 11 ? `55${d}` : d;
};

export const waLink = (number: string, msg: string) =>
  `https://wa.me/${normPhone(number)}?text=${encodeURIComponent(msg)}`;
