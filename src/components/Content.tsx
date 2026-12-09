import { useEffect, useRef, useState, type ReactNode, type FormEvent } from "react";
import closet from "../assets/img/closet.jpg";
import banheiro from "../assets/img/banheiro.jpg";
import quarto from "../assets/img/quarto.jpg";
import living from "../assets/img/living.jpg";
import { Arrow, InstagramIcon, SawMark, WhatsAppIcon } from "./icons";
import { BRAND, INSTAGRAM_HANDLE, INSTAGRAM_URL, WA_DEFAULT, wa } from "../config";

/* ---------- helpers ---------- */
function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: on ? 1 : 0,
        transform: on ? "none" : "translateY(28px)",
        transition: `opacity .9s ease ${delay}ms, transform .9s cubic-bezier(.2,.8,.2,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

const Eyebrow = ({ children, dark = false }: { children: ReactNode; dark?: boolean }) => (
  <p className={`mb-5 text-[12px] font-medium uppercase tracking-[0.28em] ${dark ? "text-[#9a6a2c]" : "text-[#e3a04a]"}`}>
    {children}
  </p>
);

/* ---------- data (legendas do Instagram viram o texto do site) ---------- */
type Project = {
  tag: string;
  title: string;
  img: string;
  alt: string;
  paragraphs: string[];
  bullets?: string[];
  closing: string;
  hashtags?: string[];
};

const PROJECTS: Project[] = [
  {
    tag: "Closet",
    title: "A arte de organizar com elegância!",
    img: closet,
    alt: "Closet planejado com prateleiras em madeira clara, gavetas brancas e nicho central ripado",
    paragraphs: [
      "Esse closet planejado traz a união perfeita entre funcionalidade e estética. Com acabamento amadeirado, iluminação moderna e distribuição inteligente dos espaços, cada detalhe foi pensado para oferecer praticidade no dia a dia sem abrir mão do visual sofisticado.",
      "As prateleiras amplas, gavetas espaçosas e o nicho central criam um ambiente harmonioso, ideal para quem valoriza organização e estilo no mesmo projeto.",
    ],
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
    closing: "Fusão Móveis Planejados — unindo estilo, qualidade e personalidade.",
  },
];

const PILLARS = [
  { n: "01", t: "Móveis sob medida", d: "Cada centímetro aproveitado, do closet ao living, pensado para a sua rotina." },
  { n: "02", t: "Acabamento premium", d: "Marcenaria de alta qualidade, com materiais e detalhes escolhidos com critério." },
  { n: "03", t: "Beleza e funcionalidade", d: "Estética e praticidade integradas, sem abrir mão de nenhuma das duas." },
  { n: "04", t: "Projetos exclusivos", d: "Cada cliente tem um projeto único, desenhado para o seu estilo de vida." },
];

/* ---------- sections ---------- */
function Topbar() {
  return (
    <header
      id="topbar"
      className="fixed inset-x-0 top-0 z-[90] border-b border-white/10 bg-[#181616]/85 text-[#f3e7d5] backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-8">
        <a href="#top" data-go="top" className="flex items-center gap-2.5" style={{ fontFamily: "'Libre Caslon Text', serif" }}>
          <SawMark className="h-7 w-7 text-[#e3a04a]" />
          <span className="text-[22px] leading-none tracking-[0.01em]">FUSÃO</span>
        </a>
        <nav className="hidden items-center gap-9 text-[13px] font-medium uppercase tracking-[0.06em] md:flex">
          <a href="#sobre" data-go="sobre" className="transition-colors hover:text-[#e3a04a]">Sobre</a>
          <a href="#projetos" data-go="projetos" className="transition-colors hover:text-[#e3a04a]">Projetos</a>
          <a href="#instagram" data-go="instagram" className="transition-colors hover:text-[#e3a04a]">Instagram</a>
          <a href="#contato" data-go="contato" className="transition-colors hover:text-[#e3a04a]">Contato</a>
        </nav>
        <div className="flex items-center gap-2.5">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-[#e3a04a] hover:text-[#e3a04a]"
          >
            <InstagramIcon className="h-[18px] w-[18px]" />
          </a>
          <a
            href={WA_DEFAULT}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 items-center gap-2 rounded-full bg-[#25d366] px-4 text-[13px] font-semibold text-white! [text-shadow:0_1px_2px_rgba(0,0,0,0.35)] transition-transform hover:scale-[1.03]"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            <span className="hidden sm:inline">Orçamento</span>
          </a>
          <button
            aria-label="Abrir menu"
            onClick={() => window.dispatchEvent(new Event("open-menu"))}
            className="relative ml-1 h-10 w-10 md:hidden"
          >
            <span className="absolute left-2 right-2 top-[14px] h-[1.5px] bg-current" />
            <span className="absolute bottom-[14px] left-2 right-2 h-[1.5px] bg-current" />
          </button>
        </div>
      </div>
    </header>
  );
}

function About() {
  return (
    <section id="sobre" className="relative px-5 pb-24 pt-28 md:px-8 md:pb-32 md:pt-40">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid items-end gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-8">
            <Eyebrow>Nossa história</Eyebrow>
            <h2 className="text-[40px] font-thin leading-[1.02] tracking-[-0.01em] sm:text-[56px] md:text-[84px]">
              Transformando ambientes em <span className="font-semibold">experiências únicas.</span>
            </h2>
          </Reveal>
          <Reveal className="md:col-span-4" delay={120}>
            <div className="flex items-center gap-5">
              <SawMark className="h-24 w-24 shrink-0 text-[#e3a04a] md:h-28 md:w-28" />
              <div>
                <div className="text-[28px] font-semibold leading-none tracking-wide">FUSÃO</div>
                <div className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.3em] text-[#e3a04a]">Móveis planejados</div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14 max-w-2xl" delay={80}>
          <p className="text-[17px] leading-[1.7] text-[#f3e7d5]/80">
            Na {BRAND}, cada projeto é pensado para elevar o nível de conforto, sofisticação e funcionalidade da sua casa.
            Do primeiro traço à instalação, unimos marcenaria de alta qualidade, design inteligente e acabamento premium
            para criar ambientes leves, acolhedores e totalmente personalizados.
          </p>
        </Reveal>

        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <Reveal key={p.n} delay={i * 90} className="bg-[#181616]">
              <div className="h-full p-7 md:p-8">
                <div className="text-[13px] font-medium tracking-[0.2em] text-[#e3a04a]">{p.n}</div>
                <h3 className="mt-10 text-[22px] font-light leading-tight">{p.t}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#f3e7d5]/70">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ p, i }: { p: Project; i: number }) {
  const flip = i % 2 === 1;
  return (
    <article className="grid items-center gap-8 md:grid-cols-12 md:gap-14">
      <Reveal className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
        <div className="group relative overflow-hidden rounded-[22px] bg-[#2a2320] shadow-[0_30px_60px_-30px_rgba(26,20,12,0.5)]">
          <img
            src={p.img}
            alt={p.alt}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04] md:aspect-[6/5]"
          />
          <div className="absolute left-4 top-4 rounded-full bg-[#181616]/70 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#f3e7d5] backdrop-blur">
            {p.tag}
          </div>
          <div className="absolute bottom-3 right-5 text-[64px] font-thin leading-none text-white/80 md:text-[88px]">
            {String(i + 1).padStart(2, "0")}
          </div>
        </div>
      </Reveal>
      <Reveal className={`md:col-span-5 ${flip ? "md:order-1" : ""}`} delay={120}>
        <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.28em] text-[#9a6a2c]">Projeto entregue · {p.tag}</p>
        <h3 className="text-[30px] font-light leading-[1.1] tracking-[-0.01em] md:text-[40px]">{p.title}</h3>
        <div className="mt-6 space-y-4 text-[15px] leading-[1.7] text-[#1a140c]/80">
          {p.paragraphs.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        {p.bullets && (
          <ul className="mt-6 space-y-2.5 text-[14.5px] text-[#1a140c]/90">
            {p.bullets.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <span className="mt-[7px] h-2 w-2 shrink-0 rotate-45 bg-[#c98a3a]" />
                {b}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-6 text-[15px] font-medium leading-snug">{p.closing}</p>
        {p.hashtags && (
          <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-[12.5px] text-[#9a6a2c]">
            {p.hashtags.map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>
        )}
        <a
          href={wa(`Olá! Vi o projeto "${p.title}" (${p.tag}) no site da ${BRAND} e gostaria de um orçamento para um ambiente parecido.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-[#1a140c] px-6 text-[14px] font-medium text-[#f3e7d5] transition-colors hover:bg-[#2b2118]"
        >
          <WhatsAppIcon className="h-[18px] w-[18px] text-[#25d366]" />
          Quero um projeto assim
          <Arrow className="h-2.5 w-7" />
        </a>
      </Reveal>
    </article>
  );
}

function Projects() {
  return (
    <section id="projetos" className="bg-[#f3e7d5] px-5 py-24 text-[#1a140c] md:px-8 md:py-36">
      <div className="mx-auto max-w-[1280px]">
        <Reveal className="mb-16 max-w-3xl md:mb-24">
          <Eyebrow dark>Portfólio</Eyebrow>
          <h2 className="text-[40px] font-thin leading-[1.02] tracking-[-0.01em] sm:text-[56px] md:text-[84px]">
            Projetos <span className="font-semibold">entregues.</span>
          </h2>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-[#1a140c]/75">
            Ambientes reais, desenhados sob medida e entregues com o olhar de quem entende de elegância e precisão.
          </p>
        </Reveal>
        <div className="space-y-24 md:space-y-36">
          {PROJECTS.map((p, i) => (
            <ProjectRow key={p.tag} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Instagram() {
  return (
    <section id="instagram" className="wood-grain px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto grid max-w-[1280px] items-center gap-14 md:grid-cols-2">
        <Reveal>
          <Eyebrow>Instagram</Eyebrow>
          <h2 className="text-[38px] font-thin leading-[1.04] tracking-[-0.01em] sm:text-[52px] md:text-[68px]">
            Acompanhe cada <span className="font-semibold">novo projeto.</span>
          </h2>
          <p className="mt-6 max-w-md text-[16px] leading-relaxed text-[#f3e7d5]/75">
            Bastidores, medidas, acabamentos e ambientes recém-entregues. Siga a Fusão e veja a marcenaria sob medida
            ganhando forma.
          </p>

          <div className="mt-9 flex max-w-md items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#f9a825] via-[#e1306c] to-[#833ab4] p-[2.5px]">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-[#d9a566] text-[#8a5522]">
                <SawMark className="h-10 w-10" />
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[15px] font-semibold">{INSTAGRAM_HANDLE.replace("@", "")}</div>
              <div className="text-[13px] text-[#f3e7d5]/60">Fusão Móveis Planejados</div>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 shrink-0 items-center rounded-lg bg-[#0095f6] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1877f2]"
            >
              Seguir
            </a>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-14 items-center gap-3 rounded-full bg-gradient-to-r from-[#f9a825] via-[#e1306c] to-[#833ab4] px-8 text-[15px] font-semibold text-white shadow-[0_18px_40px_-18px_rgba(225,48,108,0.8)] transition-transform hover:scale-[1.03]"
          >
            <InstagramIcon className="h-5 w-5" />
            Seguir {INSTAGRAM_HANDLE}
          </a>
        </Reveal>

        <Reveal delay={120}>
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {[closet, banheiro, quarto, living].map((src, i) => (
              <a
                key={i}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ver no Instagram"
                className={`group relative block overflow-hidden rounded-2xl ${i % 2 ? "translate-y-6" : ""}`}
              >
                <img src={src} alt="" loading="lazy" className="aspect-square w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 text-white opacity-0 transition-all group-hover:bg-black/35 group-hover:opacity-100">
                  <InstagramIcon className="h-8 w-8" />
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const ROOMS = ["Closet", "Cozinha", "Quarto", "Sala / Living", "Banheiro", "Home office", "Outro ambiente"];

function Contact() {
  const [name, setName] = useState("");
  const [room, setRoom] = useState(ROOMS[0]);
  const [msg, setMsg] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Olá! Meu nome é ${name || "(sem nome)"}. Tenho interesse em móveis planejados para: ${room}.${
      msg ? `\n\n${msg}` : ""
    }`;
    window.open(wa(text), "_blank", "noopener,noreferrer");
  };

  const field =
    "w-full rounded-xl border border-[#1a140c]/15 bg-white/60 px-4 py-3.5 text-[15px] text-[#1a140c] outline-none transition-colors placeholder:text-[#1a140c]/40 focus:border-[#c98a3a]";

  return (
    <section id="contato" className="bg-[#f3e7d5] px-5 pb-24 pt-8 text-[#1a140c] md:px-8 md:pb-32">
      <div className="mx-auto max-w-[1280px] overflow-hidden rounded-[28px] bg-[#221d18] text-[#f3e7d5]">
        <div className="grid md:grid-cols-2">
          <Reveal className="p-8 md:p-14">
            <Eyebrow>Orçamento</Eyebrow>
            <h2 className="text-[38px] font-thin leading-[1.04] tracking-[-0.01em] sm:text-[48px] md:text-[60px]">
              Vamos planejar o <span className="font-semibold">seu ambiente?</span>
            </h2>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-[#f3e7d5]/75">
              Conte o que você imagina e responderemos direto pelo WhatsApp. Projetos exclusivos para cada cliente, do
              closet ao living.
            </p>
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex h-14 items-center gap-3 rounded-full bg-[#25d366] px-8 text-[16px] font-semibold text-white! [text-shadow:0_1px_2px_rgba(0,0,0,0.35)] shadow-[0_18px_40px_-18px_rgba(37,211,102,0.8)] transition-transform hover:scale-[1.03]"
            >
              <WhatsAppIcon className="h-6 w-6" />
              Chamar no WhatsApp
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-2 text-[14px] text-[#f3e7d5]/70 transition-colors hover:text-[#e3a04a]"
            >
              <InstagramIcon className="h-[18px] w-[18px]" />
              ou siga {INSTAGRAM_HANDLE}
            </a>
          </Reveal>

          <Reveal className="bg-[#f3e7d5] p-8 md:p-14" delay={100}>
            <form onSubmit={submit} className="space-y-4">
              <h3 className="mb-2 text-[22px] font-light">Envie os detalhes do seu projeto</h3>
              <label className="block">
                <span className="mb-2 block text-[12px] font-medium uppercase tracking-[0.16em] text-[#1a140c]/70">Seu nome</span>
                <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Como podemos te chamar?" />
              </label>
              <label className="block">
                <span className="mb-2 block text-[12px] font-medium uppercase tracking-[0.16em] text-[#1a140c]/70">Ambiente</span>
                <select className={field} value={room} onChange={(e) => setRoom(e.target.value)}>
                  {ROOMS.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-[12px] font-medium uppercase tracking-[0.16em] text-[#1a140c]/70">Conte sua ideia</span>
                <textarea
                  className={`${field} min-h-[120px] resize-y`}
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="Medidas aproximadas, estilo, prazo…"
                />
              </label>
              <button
                type="submit"
                className="flex h-14 w-full items-center justify-center gap-3 rounded-full bg-[#1a140c] text-[15px] font-medium text-[#f3e7d5] transition-colors hover:bg-[#2b2118]"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#25d366]" />
                Enviar pelo WhatsApp
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#181616] px-5 py-12 md:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="flex items-center gap-3" style={{ fontFamily: "'Libre Caslon Text', serif" }}>
          <SawMark className="h-9 w-9 text-[#e3a04a]" />
          <div>
            <div className="text-[24px] leading-none">FUSÃO</div>
            <div className="mt-1 font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#f3e7d5]/60">
              Móveis planejados
            </div>
          </div>
        </div>
        <p className="max-w-sm text-[14px] leading-relaxed text-[#f3e7d5]/60">
          Transformando ambientes em experiências únicas.
        </p>
        <div className="flex items-center gap-3 text-[13px] text-[#f3e7d5]/80">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#e3a04a]">
            <InstagramIcon className="h-[18px] w-[18px]" />
            {INSTAGRAM_HANDLE}
          </a>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-[1280px] border-t border-white/10 pt-6 text-[12px] text-[#f3e7d5]/40">
        © {new Date().getFullYear()} {BRAND}. Todos os direitos reservados.
      </div>
    </footer>
  );
}

function MenuOverlay() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const o = () => setOpen(true);
    window.addEventListener("open-menu", o);
    return () => window.removeEventListener("open-menu", o);
  }, []);
  if (!open) return null;
  const close = () => setOpen(false);
  const link = "block py-3 text-[34px] font-thin tracking-[-0.01em] transition-colors hover:text-[#e3a04a]";
  return (
    <div data-lenis-prevent className="fixed inset-0 z-[120] flex flex-col bg-[#181616] px-6 py-6 text-[#f3e7d5]">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2.5" style={{ fontFamily: "'Libre Caslon Text', serif" }}>
          <SawMark className="h-7 w-7 text-[#e3a04a]" />
          <span className="text-[22px]">FUSÃO</span>
        </span>
        <button onClick={close} aria-label="Fechar menu" className="relative h-11 w-11">
          <span className="absolute left-2 right-2 top-1/2 h-[1.5px] rotate-45 bg-current" />
          <span className="absolute left-2 right-2 top-1/2 h-[1.5px] -rotate-45 bg-current" />
        </button>
      </div>
      <nav className="mt-14 flex-1">
        <a href="#top" data-go="top" onClick={close} className={link}>Início</a>
        <a href="#sobre" data-go="sobre" onClick={close} className={link}>Nossa história</a>
        <a href="#projetos" data-go="projetos" onClick={close} className={link}>Projetos entregues</a>
        <a href="#instagram" data-go="instagram" onClick={close} className={link}>Instagram</a>
        <a href="#contato" data-go="contato" onClick={close} className={link}>Contato</a>
      </nav>
      <div className="flex flex-col gap-3 pb-4">
        <a
          href={WA_DEFAULT}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 items-center justify-center gap-3 rounded-full bg-[#25d366] text-[16px] font-semibold text-white! [text-shadow:0_1px_2px_rgba(0,0,0,0.35)]"
        >
          <WhatsAppIcon className="h-6 w-6" />
          Orçar no WhatsApp
        </a>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 items-center justify-center gap-3 rounded-full border border-white/30 text-[16px] font-medium"
        >
          <InstagramIcon className="h-5 w-5" />
          Seguir no Instagram
        </a>
      </div>
    </div>
  );
}

export default function Content() {
  return (
    <>
      <main id="more" className="relative z-40 rounded-t-[28px] bg-[#181616] text-[#f3e7d5]">
        <About />
        <Projects />
        <Instagram />
        <Contact />
        <Footer />
      </main>
      <Topbar />
      <a
        id="wafab"
        href={WA_DEFAULT}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-[95] flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_14px_34px_-8px_rgba(0,0,0,0.5)]"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
      <MenuOverlay />
    </>
  );
}
