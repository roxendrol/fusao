import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { DEFAULTS, mergeContent, type SiteContent } from "../content";

const TK = "fusao_admin_token";
const Tok = createContext("");

async function api(path: string, opts: RequestInit = {}, token = "") {
  const r = await fetch(path, {
    ...opts,
    cache: "no-store",
    headers: { ...(opts.headers || {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
  });
  let data: any = null;
  try {
    data = await r.json();
  } catch {
    /* sem corpo JSON */
  }
  if (!r.ok) throw new Error(data?.error || (r.status === 404 ? "Servidor não encontrado (só funciona no site publicado)." : `Erro ${r.status}`));
  return data;
}

/* ---------- campos ---------- */
type F = {
  k: string;
  label: string;
  t: "text" | "area" | "image" | "list" | "listarea" | "images" | "items";
  hint?: string;
  of?: F[];
  blank?: any;
  fixed?: boolean;
  name?: (it: any, i: number) => string;
};

const get = (o: any, p: string) => p.split(".").reduce((a, k) => a?.[k], o);
const set = (o: any, p: string, v: any): any => {
  const [h, ...r] = p.split(".");
  return { ...o, [h]: r.length ? set(o?.[h] ?? {}, r.join("."), v) : v };
};

const SECTIONS: { title: string; fields: F[] }[] = [
  {
    title: "Contato e redes sociais",
    fields: [
      { k: "contact.whatsapp", label: "WhatsApp", t: "text", hint: "Com DDD. Ex.: 51 99505-6087" },
      { k: "contact.waMessage", label: "Mensagem que já vem escrita no WhatsApp", t: "area" },
      { k: "contact.instagramHandle", label: "Instagram (@)", t: "text" },
      { k: "contact.instagramUrl", label: "Link do Instagram", t: "text" },
    ],
  },
  {
    title: "Marca e Google",
    fields: [
      { k: "brand.name", label: "Nome completo da empresa", t: "text" },
      { k: "brand.logo", label: "Nome do logo (grande)", t: "text" },
      { k: "brand.logoSub", label: "Texto abaixo do logo", t: "text" },
      { k: "seo.title", label: "Título que aparece no Google e na aba", t: "text" },
      { k: "seo.description", label: "Descrição que aparece no Google", t: "area" },
    ],
  },
  {
    title: "Topo do site",
    fields: [
      { k: "hero.image", label: "Foto grande do fundo", t: "image" },
      { k: "hero.caption", label: "Frase de abertura", t: "text" },
      { k: "hero.title", label: "Título grande", t: "text" },
      { k: "hero.paragraph", label: "Parágrafo do título", t: "area" },
      { k: "hero.noteTitle", label: "Chamada pequena", t: "text" },
      { k: "hero.notePill", label: "Selo da chamada", t: "text" },
      { k: "hero.noteText", label: "Texto da chamada", t: "area", hint: "Enter quebra a linha" },
      { k: "hero.awardLabel", label: "Selo: rótulo", t: "text" },
      { k: "hero.awardValue", label: "Selo: destaque", t: "text" },
      { k: "hero.awardTitle", label: "Selo: título", t: "text" },
      { k: "hero.awardText", label: "Selo: texto", t: "area" },
      { k: "hero.discover", label: "Botão “ver projetos”", t: "text" },
      { k: "hero.waButton", label: "Botão do WhatsApp", t: "text" },
      { k: "hero.igButton", label: "Botão do Instagram", t: "text" },
      { k: "hero.explore", label: "Texto “explore mais”", t: "text" },
    ],
  },
  {
    title: "3 fotos em destaque (topo)",
    fields: [
      {
        k: "shots",
        label: "Fotos",
        t: "items",
        fixed: true,
        name: (it) => it.label || "Foto",
        of: [
          { k: "img", label: "Foto", t: "image" },
          { k: "label", label: "Legenda", t: "text" },
          { k: "alt", label: "Descrição da foto (acessibilidade)", t: "text" },
        ],
      },
    ],
  },
  {
    title: "Seção “Nossa arte”",
    fields: [
      { k: "panel.titleA", label: "Título (parte normal)", t: "text" },
      { k: "panel.titleB", label: "Título (parte em destaque)", t: "text" },
      { k: "panel.copy", label: "Texto", t: "area" },
      { k: "panel.discover", label: "Botão", t: "text" },
      { k: "panel.tileLeftImg", label: "Foto da esquerda", t: "image" },
      { k: "panel.tileLeftAlt", label: "Descrição da foto da esquerda", t: "text" },
      { k: "panel.tileRightImg", label: "Foto da direita", t: "image" },
      { k: "panel.tileRightAlt", label: "Descrição da foto da direita", t: "text" },
      { k: "panel.cardTitle", label: "Cartão: título", t: "area", hint: "Enter quebra a linha" },
      { k: "panel.cardText", label: "Cartão: texto", t: "area" },
      { k: "panel.cardLink", label: "Cartão: link", t: "text" },
    ],
  },
  {
    title: "Nossa história",
    fields: [
      { k: "about.eyebrow", label: "Rótulo pequeno", t: "text" },
      { k: "about.titleA", label: "Título (parte normal)", t: "text" },
      { k: "about.titleB", label: "Título (parte em destaque)", t: "text" },
      { k: "about.text", label: "Texto", t: "area" },
      {
        k: "about.pillars",
        label: "Os 4 pilares (pode adicionar ou remover)",
        t: "items",
        blank: { t: "Novo pilar", d: "" },
        name: (it, i) => `${i + 1}. ${it.t}`,
        of: [
          { k: "t", label: "Título", t: "text" },
          { k: "d", label: "Texto", t: "area" },
        ],
      },
    ],
  },
  {
    title: "Projetos entregues",
    fields: [
      { k: "projects.eyebrow", label: "Rótulo pequeno", t: "text" },
      { k: "projects.titleA", label: "Título (parte normal)", t: "text" },
      { k: "projects.titleB", label: "Título (parte em destaque)", t: "text" },
      { k: "projects.intro", label: "Texto de abertura", t: "area" },
      { k: "projects.rowLabel", label: "Rótulo de cada projeto", t: "text" },
      { k: "projects.cta", label: "Texto do botão de cada projeto", t: "text" },
      {
        k: "projects.items",
        label: "Projetos (adicione, remova ou mude a ordem)",
        t: "items",
        blank: { tag: "Novo projeto", title: "", img: "", alt: "", paragraphs: [""], bullets: [], closing: "", hashtags: [] },
        name: (it, i) => `${i + 1}. ${it.tag || "Projeto"}`,
        of: [
          { k: "img", label: "Foto do projeto", t: "image" },
          { k: "tag", label: "Ambiente (ex.: Closet)", t: "text" },
          { k: "title", label: "Título", t: "text" },
          { k: "paragraphs", label: "Parágrafos", t: "listarea" },
          { k: "bullets", label: "Lista de destaques (opcional)", t: "list" },
          { k: "closing", label: "Frase final", t: "area" },
          { k: "hashtags", label: "Hashtags (opcional)", t: "list" },
          { k: "alt", label: "Descrição da foto (acessibilidade)", t: "text" },
        ],
      },
    ],
  },
  {
    title: "Instagram",
    fields: [
      { k: "instagram.eyebrow", label: "Rótulo pequeno", t: "text" },
      { k: "instagram.titleA", label: "Título (parte normal)", t: "text" },
      { k: "instagram.titleB", label: "Título (parte em destaque)", t: "text" },
      { k: "instagram.text", label: "Texto", t: "area" },
      { k: "instagram.profileSub", label: "Texto abaixo do @", t: "text" },
      { k: "instagram.images", label: "Fotos da grade", t: "images" },
    ],
  },
  {
    title: "Orçamento / Contato",
    fields: [
      { k: "contactSec.eyebrow", label: "Rótulo pequeno", t: "text" },
      { k: "contactSec.titleA", label: "Título (parte normal)", t: "text" },
      { k: "contactSec.titleB", label: "Título (parte em destaque)", t: "text" },
      { k: "contactSec.text", label: "Texto", t: "area" },
      { k: "contactSec.button", label: "Botão do WhatsApp", t: "text" },
      { k: "contactSec.formTitle", label: "Título do formulário", t: "text" },
      { k: "contactSec.rooms", label: "Opções de ambiente do formulário", t: "list" },
    ],
  },
  { title: "Rodapé", fields: [{ k: "footer.text", label: "Frase do rodapé", t: "text" }] },
];

/* ---------- foto: reduz no celular e envia ---------- */
async function toJpeg(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  const s = Math.min(1, 2200 / Math.max(bmp.width, bmp.height));
  const cv = document.createElement("canvas");
  cv.width = Math.round(bmp.width * s);
  cv.height = Math.round(bmp.height * s);
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.drawImage(bmp, 0, 0, cv.width, cv.height);
  return new Promise((res, rej) => cv.toBlob((b) => (b ? res(b) : rej(new Error("Imagem inválida"))), "image/jpeg", 0.86));
}

const inp =
  "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-[15px] text-[#f3e7d5] outline-none placeholder:text-white/30 focus:border-[#e3a04a]";
const btn = "rounded-full border border-white/20 px-4 py-2 text-[13px] font-medium text-[#f3e7d5] active:scale-95";

function ImageBox({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const token = useContext(Tok);
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const pick = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    setErr("");
    try {
      const blob = await toJpeg(file);
      const d = await api("/api/upload", { method: "POST", headers: { "Content-Type": "image/jpeg" }, body: blob }, token);
      onChange(d.url);
    } catch (e: any) {
      setErr(e.message);
    }
    setBusy(false);
    if (ref.current) ref.current.value = "";
  };
  return (
    <div className="flex items-center gap-4">
      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white/5">
        {value && <img src={value} alt="" className="h-full w-full object-cover" />}
      </div>
      <div className="min-w-0 flex-1">
        <button type="button" className={btn} disabled={busy} onClick={() => ref.current?.click()}>
          {busy ? "Enviando…" : value ? "Trocar foto" : "Escolher foto"}
        </button>
        <input ref={ref} type="file" accept="image/*" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
        {err && <p className="mt-2 text-[13px] text-red-300">{err}</p>}
      </div>
    </div>
  );
}

function Strings({ value, onChange, area, images }: { value: string[]; onChange: (v: string[]) => void; area?: boolean; images?: boolean }) {
  const arr = value || [];
  const up = (i: number, v: string) => onChange(arr.map((x, j) => (j === i ? v : x)));
  return (
    <div className="space-y-3">
      {arr.map((s, i) => (
        <div key={i} className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            {images ? (
              <ImageBox value={s} onChange={(v) => up(i, v)} />
            ) : area ? (
              <textarea className={`${inp} min-h-[110px]`} value={s} onChange={(e) => up(i, e.target.value)} />
            ) : (
              <input className={inp} value={s} onChange={(e) => up(i, e.target.value)} />
            )}
          </div>
          <button type="button" aria-label="Remover" className={`${btn} shrink-0`} onClick={() => onChange(arr.filter((_, j) => j !== i))}>
            ✕
          </button>
        </div>
      ))}
      <button type="button" className={btn} onClick={() => onChange([...arr, ""])}>
        + Adicionar
      </button>
    </div>
  );
}

function Items({ f, value, onChange }: { f: F; value: any[]; onChange: (v: any[]) => void }) {
  const arr = value || [];
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= arr.length) return;
    const a = [...arr];
    [a[i], a[j]] = [a[j], a[i]];
    onChange(a);
  };
  return (
    <div className="space-y-3">
      {arr.map((it, i) => (
        <details key={i} className="rounded-2xl border border-white/10 bg-white/[0.03]">
          <summary className="cursor-pointer select-none px-4 py-3.5 text-[15px] font-medium">{f.name ? f.name(it, i) : `Item ${i + 1}`}</summary>
          <div className="space-y-5 border-t border-white/10 p-4">
            <Fields fields={f.of!} value={it} onChange={(v) => onChange(arr.map((x, j) => (j === i ? v : x)))} />
            {!f.fixed && (
              <div className="flex flex-wrap gap-2">
                <button type="button" className={btn} onClick={() => move(i, -1)}>↑ Subir</button>
                <button type="button" className={btn} onClick={() => move(i, 1)}>↓ Descer</button>
                <button
                  type="button"
                  className={`${btn} text-red-300`}
                  onClick={() => window.confirm("Remover este item?") && onChange(arr.filter((_, j) => j !== i))}
                >
                  Remover
                </button>
              </div>
            )}
          </div>
        </details>
      ))}
      {!f.fixed && (
        <button type="button" className={btn} onClick={() => onChange([...arr, structuredClone(f.blank)])}>
          + Adicionar
        </button>
      )}
    </div>
  );
}

function Fields({ fields, value, onChange }: { fields: F[]; value: any; onChange: (v: any) => void }) {
  return (
    <>
      {fields.map((f) => {
        const v = get(value, f.k);
        const up = (x: any) => onChange(set(value, f.k, x));
        return (
          <div key={f.k}>
            <div className="mb-2 text-[12px] font-medium uppercase tracking-[0.14em] text-[#e3a04a]">{f.label}</div>
            {f.hint && <div className="-mt-1 mb-2 text-[12px] text-white/45">{f.hint}</div>}
            {f.t === "text" && <input className={inp} value={v ?? ""} onChange={(e) => up(e.target.value)} />}
            {f.t === "area" && <textarea className={`${inp} min-h-[110px]`} value={v ?? ""} onChange={(e) => up(e.target.value)} />}
            {f.t === "image" && <ImageBox value={v ?? ""} onChange={up} />}
            {f.t === "list" && <Strings value={v} onChange={up} />}
            {f.t === "listarea" && <Strings value={v} onChange={up} area />}
            {f.t === "images" && <Strings value={v} onChange={up} images />}
            {f.t === "items" && <Items f={f} value={v} onChange={up} />}
          </div>
        );
      })}
    </>
  );
}

/* ---------- telas ---------- */
const Shell = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-[#181616] text-[#f3e7d5]" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
    {children}
  </div>
);

function Gate({ mode, onDone }: { mode: "setup" | "login"; onDone: (token: string) => void }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [pass2, setPass2] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setErr("");
    if (mode === "setup" && pass !== pass2) return setErr("As senhas não são iguais.");
    setBusy(true);
    try {
      const d = await api("/api/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: mode, user, pass }) });
      onDone(d.token);
    } catch (e: any) {
      setErr(e.message);
    }
    setBusy(false);
  };
  return (
    <Shell>
      <form onSubmit={submit} className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-4 px-6 py-10">
        <div className="text-[28px] font-light">{mode === "setup" ? "Criar seu acesso" : "Entrar no painel"}</div>
        <p className="text-[14px] text-white/60">
          {mode === "setup"
            ? "Primeiro acesso: escolha um usuário e uma senha. Guarde bem — é com eles que você vai editar o site."
            : "Digite seu usuário e senha para editar o site."}
        </p>
        <input className={inp} placeholder="Usuário" autoCapitalize="none" autoComplete="username" value={user} onChange={(e) => setUser(e.target.value)} />
        <input className={inp} type="password" placeholder="Senha" autoComplete={mode === "setup" ? "new-password" : "current-password"} value={pass} onChange={(e) => setPass(e.target.value)} />
        {mode === "setup" && <input className={inp} type="password" placeholder="Repita a senha" autoComplete="new-password" value={pass2} onChange={(e) => setPass2(e.target.value)} />}
        {err && <p className="text-[14px] text-red-300">{err}</p>}
        <button disabled={busy} className="h-14 rounded-full bg-[#e3a04a] text-[15px] font-semibold text-[#1a140c] disabled:opacity-60">
          {busy ? "Aguarde…" : mode === "setup" ? "Criar acesso" : "Entrar"}
        </button>
        <a href="/" className="text-center text-[13px] text-white/50">← Voltar ao site</a>
      </form>
    </Shell>
  );
}

function Editor({ token, initial, onLogout }: { token: string; initial: SiteContent; onLogout: () => void }) {
  const [data, setData] = useState<SiteContent>(initial);
  const [dirty, setDirty] = useState(false);
  const [msg, setMsg] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const save = async () => {
    setSaving(true);
    setMsg("");
    try {
      await api("/api/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ content: data }) }, token);
      setDirty(false);
      setMsg("✓ Salvo! O site já está atualizado.");
    } catch (e: any) {
      setMsg(e.message);
    }
    setSaving(false);
  };

  return (
    <Tok.Provider value={token}>
      <Shell>
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#181616]/95 px-5 py-3 backdrop-blur">
          <div className="text-[17px] font-medium">Painel da Fusão</div>
          <div className="flex gap-2">
            <a href="/" className={btn}>Ver site</a>
            <button className={btn} onClick={onLogout}>Sair</button>
          </div>
        </header>
        <main className="mx-auto max-w-2xl space-y-3 px-4 pb-40 pt-5">
          <p className="mb-2 text-[14px] text-white/60">Toque numa seção para editar. Depois de mexer, aperte “Salvar alterações” no fim da tela.</p>
          {SECTIONS.map((s) => (
            <details key={s.title} className="rounded-2xl border border-white/10 bg-white/[0.04]">
              <summary className="cursor-pointer select-none px-5 py-4 text-[16px] font-medium">{s.title}</summary>
              <div className="space-y-6 border-t border-white/10 p-5">
                <Fields fields={s.fields} value={data} onChange={(v) => { setData(v); setDirty(true); setMsg(""); }} />
              </div>
            </details>
          ))}
        </main>
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-[#181616]/95 px-4 pb-[max(env(safe-area-inset-bottom),12px)] pt-3 backdrop-blur">
          <div className="mx-auto max-w-2xl">
            {msg && <p className={`mb-2 text-center text-[13px] ${msg.startsWith("✓") ? "text-emerald-300" : "text-red-300"}`}>{msg}</p>}
            <button onClick={save} disabled={saving || !dirty} className="h-14 w-full rounded-full bg-[#e3a04a] text-[15px] font-semibold text-[#1a140c] disabled:opacity-40">
              {saving ? "Salvando…" : dirty ? "Salvar alterações" : "Nenhuma alteração"}
            </button>
          </div>
        </div>
      </Shell>
    </Tok.Provider>
  );
}

export default function Admin() {
  const [state, setState] = useState<"loading" | "setup" | "login" | "edit" | "error">("loading");
  const [token, setToken] = useState("");
  const [content, setContent] = useState<SiteContent>(DEFAULTS);
  const [err, setErr] = useState("");

  const enter = async (t: string) => {
    let saved = null;
    try {
      saved = (await api("/api/content")).content;
    } catch {
      /* usa padrão */
    }
    localStorage.setItem(TK, t);
    setToken(t);
    setContent(mergeContent(saved));
    setState("edit");
  };

  useEffect(() => {
    document.title = "Painel · Fusão";
    const m = document.createElement("meta");
    m.name = "robots";
    m.content = "noindex";
    document.head.appendChild(m);
    (async () => {
      try {
        const t = localStorage.getItem(TK) || "";
        const s = await api("/api/auth", {}, t);
        if (!s.configured) setState("setup");
        else if (s.valid) await enter(t);
        else setState("login");
      } catch (e: any) {
        setErr(e.message);
        setState("error");
      }
    })();
    return () => m.remove();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (state === "loading") return <Shell><div className="p-10 text-center text-white/60">Carregando…</div></Shell>;
  if (state === "error")
    return (
      <Shell>
        <div className="mx-auto max-w-sm p-10 text-center">
          <p className="text-red-300">{err}</p>
          <a href="/" className={`${btn} mt-6 inline-block`}>← Voltar ao site</a>
        </div>
      </Shell>
    );
  if (state === "setup" || state === "login") return <Gate mode={state} onDone={enter} />;
  return (
    <Editor
      token={token}
      initial={content}
      onLogout={() => {
        localStorage.removeItem(TK);
        setState("login");
      }}
    />
  );
}
