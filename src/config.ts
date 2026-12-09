// ============================================================
//  CONFIGURAÇÃO DO NEGÓCIO — edite aqui e o site inteiro atualiza
// ============================================================

// WhatsApp: somente números, com DDI + DDD. Ex.: 5511999999999
// TODO: troque pelo número real da Fusão Móveis Planejados.
export const WHATSAPP_NUMBER = "5500000000000";

export const INSTAGRAM_HANDLE = "@fusaomoveisplanejados";
export const INSTAGRAM_URL = "https://www.instagram.com/fusaomoveisplanejados/";

export const BRAND = "Fusão Móveis Planejados";

export const wa = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export const WA_DEFAULT = wa(
  "Olá! Vim pelo site da Fusão Móveis Planejados e gostaria de fazer um orçamento."
);
