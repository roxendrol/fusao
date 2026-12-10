import { createContext, useContext, type ReactNode } from "react";
import hero from "./assets/img/hero.jpg";
import closet from "./assets/img/closet.jpg";
import banheiro from "./assets/img/banheiro.jpg";
import quarto from "./assets/img/quarto.jpg";
import living from "./assets/img/living.jpg";
import { BRAND, INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_NUMBER, waLink } from "./config";

export type Project = {
  tag: string;
  title: string;
  img: string;
  alt: string;
  paragraphs: string[];
  bullets: string[];
  closing: string;
  hashtags: string[];
};

export const DEFAULTS = {
  contact: {
    whatsapp: WHATSAPP_NUMBER,
    instagramHandle: INSTAGRAM_HANDLE,
    instagramUrl: INSTAGRAM_URL,
    waMessage: "Olá! Vim pelo site da Fusão Móveis Planejados e gostaria de fazer um orçamento.",
  },
  brand: { name: BRAND, logo: "FUSÃO", logoSub: "Móveis planejados" },
  seo: {
    title: "Fusão Móveis Planejados — Marcenaria sob medida",
    description:
      "Fusão Móveis Planejados — marcenaria sob medida, acabamento premium e projetos exclusivos para cada cliente. Peça seu orçamento pelo WhatsApp.",
  },
  hero: {
    image: hero,
    caption: "Onde o design encontra o conforto.",
    noteTitle: "Conheça o mundo da Fusão Móveis",
    notePill: "SOB MEDIDA",
    noteText: "Móveis planejados para o dia a dia,\ncom mais elegância e funcionalidade.",
    awardLabel: "PROJETOS",
    awardValue: "100%",
    awardTitle: "Organizar com elegância",
    awardText: "Marcenaria sob medida e\nacabamento premium.",
    title: "FUSÃO",
    paragraph:
      "Mais que móveis planejados. A Fusão cria ambientes únicos, com marcenaria sob medida, acabamento premium e design para o seu dia a dia.",
    discover: "VER PROJETOS",
    waButton: "Orçar no WhatsApp",
    igButton: "Seguir no Instagram",
    explore: "EXPLORE MAIS",
  },
  shots: [
    { img: living, label: "LIVING", alt: "Living moderno com painel ripado e iluminação vertical" },
    { img: closet, label: "CLOSET", alt: "Closet planejado em madeira clara" },
    { img: banheiro, label: "BANHEIRO", alt: "Banheiro com marcenaria sob medida" },
  ],
  panel: {
    titleA: "NOSSA",
    titleB: "ARTE",
    copy: "Pequenos detalhes, grandes ambientes. A Fusão transforma espaços em experiências únicas, com móveis feitos sob medida para você.",
    discover: "VER PROJETOS",
    tileLeftImg: quarto,
    tileLeftAlt: "Quarto com marcenaria sob medida e painel amadeirado iluminado",
    tileRightImg: banheiro,
    tileRightAlt: "Banheiro com gabinete em madeira e nicho iluminado",
    cardTitle: "O que é a arte de\norganizar com elegância?",
    cardText: "É unir funcionalidade e estética: prateleiras amplas, gavetas espaçosas e cada centímetro pensado para você.",
    cardLink: "Pedir orçamento →",
  },
  about: {
    eyebrow: "Nossa história",
    titleA: "Transformando ambientes em",
    titleB: "experiências únicas.",
    text: "Na Fusão Móveis Planejados, cada projeto é pensado para elevar o nível de conforto, sofisticação e funcionalidade da sua casa. Do primeiro traço à instalação, unimos marcenaria de alta qualidade, design inteligente e acabamento premium para criar ambientes leves, acolhedores e totalmente personalizados.",
    pillars: [
      { t: "Móveis sob medida", d: "Cada centímetro aproveitado, do closet ao living, pensado para a sua rotina." },
      { t: "Acabamento premium", d: "Marcenaria de alta qualidade, com materiais e detalhes escolhidos com critério." },
      { t: "Beleza e funcionalidade", d: "Estética e praticidade integradas, sem abrir mão de nenhuma das duas." },
      { t: "Projetos exclusivos", d: "Cada cliente tem um projeto único, desenhado para o seu estilo de vida." },
    ],
  },
  projects: {
    eyebrow: "Portfólio",
    titleA: "Projetos",
    titleB: "entregues.",
    intro: "Ambientes reais, desenhados sob medida e entregues com o olhar de quem entende de elegância e precisão.",
    rowLabel: "Projeto entregue",
    cta: "Quero um projeto assim",
    items: [
      {
        tag: "Closet",
        title: "A arte de organizar com elegância!",
        img: closet,
        alt: "Closet planejado com prateleiras em madeira clara, gavetas brancas e nicho central ripado",
        paragraphs: [
          "Esse closet planejado traz a união perfeita entre funcionalidade e estética. Com acabamento amadeirado, iluminação moderna e distribuição inteligente dos espaços, cada detalhe foi pensado para oferecer praticidade no dia a dia sem abrir mão do visual sofisticado.",
          "As prateleiras amplas, gavetas espaçosas e o nicho central criam um ambiente harmonioso, ideal para quem valoriza organização e estilo no mesmo projeto.",
        ],
        bullets: [],
        closing: "Transformando ambientes em experiências únicas.",
        hashtags: ["#ClosetPlanejado", "#MóveisPlanejados", "#DesignDeInteriores"],
      },
      {
        tag: "Banheiro",
        title: "Detalhes que transformam o seu dia a dia.",
        img: banheiro,
        alt: "Banheiro com gabinete em madeira, cuba esculpida e nicho iluminado no box",
        paragraphs: [
          "Na Fusão Móveis Planejados, cada projeto é pensado para elevar o nível de conforto, sofisticação e funcionalidade da sua casa.",
          "Este banheiro destaca o equilíbrio perfeito entre acabamentos modernos, marcenaria de alta qualidade e design inteligente — criando um ambiente leve, acolhedor e totalmente personalizado para você.",
        ],
        bullets: ["Móveis sob medida", "Acabamento premium", "Integração entre beleza e funcionalidade", "Projetos exclusivos para cada cliente"],
        closing: "Transforme seus ambientes com quem entende de elegância e precisão.",
        hashtags: [],
      },
      {
        tag: "Quarto",
        title: "Um refúgio planejado para o seu bem-estar.",
        img: quarto,
        alt: "Quarto com armário e painel amadeirado iluminado atrás da cama",
        paragraphs: [
          "Na Fusão Móveis Planejados, cada detalhe é pensado para criar ambientes que unem conforto, funcionalidade e estética sofisticada.",
          "Este quarto destaca a harmonia entre iluminação acolhedora, acabamentos premium e móveis sob medida que aproveitam cada centímetro com elegância. Um espaço pensado para proporcionar noites tranquilas e um visual impecável todos os dias.",
        ],
        bullets: ["Marcenaria sob medida", "Design moderno e minimalista", "Integração perfeita entre beleza e funcionalidade", "Projeto exclusivo para o seu estilo de vida"],
        closing: "Transforme seu quarto em um verdadeiro refúgio. Fusão Móveis Planejados — onde o design encontra o conforto.",
        hashtags: ["#moveisplanejados", "#quartoaconchegante", "#designinteriores", "#marcenariapersonalizada", "#altopadrao", "#sobmedida"],
      },
      {
        tag: "Sala de estar",
        title: "Um living moderno cheio de personalidade!",
        img: living,
        alt: "Living com painel ripado amadeirado com iluminação vertical e rack suspenso clean",
        paragraphs: [
          "Esse painel planejado transforma a sala com um design elegante e contemporâneo. A combinação do ripado amadeirado com a iluminação vertical cria um efeito sofisticado e acolhedor, enquanto o rack clean e funcional garante organização sem abrir mão da estética.",
          "Cada detalhe conversa entre si: cores neutras, linhas retas e uma composição equilibrada que valoriza o ambiente e traz sensação de aconchego e amplitude.",
        ],
        bullets: [],
        closing: "Fusão Móveis Planejados — unindo estilo, qualidade e personalidade.",
        hashtags: [],
      },
    ] as Project[],
  },
  instagram: {
    eyebrow: "Instagram",
    titleA: "Acompanhe cada",
    titleB: "novo projeto.",
    text: "Bastidores, medidas, acabamentos e ambientes recém-entregues. Siga a Fusão e veja a marcenaria sob medida ganhando forma.",
    profileSub: "Fusão Móveis Planejados",
    images: [closet, banheiro, quarto, living],
  },
  contactSec: {
    eyebrow: "Orçamento",
    titleA: "Vamos planejar o",
    titleB: "seu ambiente?",
    text: "Conte o que você imagina e responderemos direto pelo WhatsApp. Projetos exclusivos para cada cliente, do closet ao living.",
    button: "Chamar no WhatsApp",
    formTitle: "Envie os detalhes do seu projeto",
    rooms: ["Closet", "Cozinha", "Quarto", "Sala / Living", "Banheiro", "Home office", "Outro ambiente"],
  },
  footer: { text: "Transformando ambientes em experiências únicas." },
};

export type SiteContent = typeof DEFAULTS;

/** Junta o que foi salvo no painel com os padrões (campos novos nunca quebram). */
function deepMerge<T>(d: T, s: any): T {
  if (Array.isArray(d)) return (Array.isArray(s) ? s : d) as T;
  if (d && typeof d === "object") {
    const out: any = {};
    for (const k in d) out[k] = deepMerge((d as any)[k], s?.[k]);
    return out;
  }
  return (typeof s === typeof d && s !== null && s !== undefined ? s : d) as T;
}
export const mergeContent = (saved: unknown): SiteContent => deepMerge(DEFAULTS, saved);

export async function loadContent(): Promise<SiteContent> {
  try {
    const r = await fetch("/api/content", { cache: "no-store" });
    if (!r.ok) throw new Error("no api");
    const { content } = await r.json();
    return mergeContent(content);
  } catch {
    return DEFAULTS;
  }
}

const Ctx = createContext<SiteContent>(DEFAULTS);
export const ContentProvider = ({ value, children }: { value: SiteContent; children: ReactNode }) => (
  <Ctx.Provider value={value}>{children}</Ctx.Provider>
);

/** Conteúdo + links já calculados (mesmos nomes usados antes no site). */
export function useSite() {
  const c = useContext(Ctx);
  const wa = (msg: string) => waLink(c.contact.whatsapp, msg);
  return {
    c,
    wa,
    WA_DEFAULT: wa(c.contact.waMessage),
    INSTAGRAM_URL: c.contact.instagramUrl,
    INSTAGRAM_HANDLE: c.contact.instagramHandle,
    BRAND: c.brand.name,
  };
}

/** Texto com quebras de linha (Enter no painel vira <br />). */
export function Lines({ text }: { text: string }) {
  const parts = text.split("\n");
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <br />}
        </span>
      ))}
    </>
  );
}
