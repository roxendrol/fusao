import Lenis from "lenis";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1,
    bx = 3 * (x2 - x1) - cx,
    ax = 1 - cx - bx;
  const cy = 3 * y1,
    by = 3 * (y2 - y1) - cy,
    ay = 1 - cy - by;
  const X = (t: number) => ((ax * t + bx) * t + cx) * t;
  const Y = (t: number) => ((ay * t + by) * t + cy) * t;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0,
      hi = 1,
      t = x;
    for (let i = 0; i < 28; i++) {
      t = (lo + hi) / 2;
      if (X(t) < x) lo = t;
      else hi = t;
    }
    return Y(t);
  };
}
const growEase = cubicBezier(0.88, 0.08, 0.48, 0.84);

type Rect = { x: number; y: number; w: number; h: number };
type Fg = { el: HTMLElement; top: number; h: number; left: number; w: number; cache: string };

const INK = [26, 20, 12];

export function initStage(heroUrl: string): () => void {
  const $ = <T extends HTMLElement = HTMLElement>(sel: string) => document.querySelector(sel) as T;

  const stage = $("#stage");
  const spacer = $("#spacer");
  const vid = $(".vid");
  const poster = $(".vid .poster");
  const glow = $(".glow");
  const caption = $(".caption");
  const slotHero = $(".tb-slot.hero");
  const slotLoad = $(".tb-slot.load");
  const tb = $(".tb");
  const h1 = $(".tb h1");
  const pc = $(".tb p.pc");
  const pl = $(".tb p.pl");
  const note = $(".note");
  const award = $(".award");
  const photo = $(".photo");
  const cta = $(".cta");
  const explore = $(".explore");
  const panel = $(".panel");
  const shots = Array.from(document.querySelectorAll<HTMLElement>(".photo .shot"));
  const pTitle = $(".p-title");
  const copyC = $(".copy.c");
  const copyL = $(".copy.l");
  const pDisc = $(".p-disc");
  const tileL = $(".tile.tl");
  const tileR = $(".tile.tr");
  const tcard = $(".tcard");
  const topbar = document.getElementById("topbar");
  const fab = document.getElementById("wafab");

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);

  let lenis: Lenis | null = null;
  if (!reduce) {
    lenis = new Lenis({ lerp: 0.06, smoothWheel: true, syncTouch: true, syncTouchLerp: 0.06 } as any);
    lenis.stop();
  }

  // ---------- measurements ----------
  let W = 0,
    H = 0,
    portrait = false;
  let tileIn = { t: 0, b: 0, l: 0, r: 0 };
  let dx = 0,
    dy = 0,
    h1Off = 0;
  const fg: Record<string, Fg> = {};
  const S: Record<string, Rect> = {};

  const mkFg = (el: HTMLElement): Fg => ({
    el,
    top: el.offsetTop,
    h: el.offsetHeight,
    left: el.offsetLeft,
    w: el.offsetWidth,
    cache: "",
  });

  function measure() {
    W = window.innerWidth;
    H = window.innerHeight;
    portrait = W <= H;
    spacer.style.height = H * 1.91 + "px";

    const tw = portrait ? W * 0.5 : W * 0.183;
    const th = portrait ? H * 0.32 : H * 0.36;
    tileIn = { t: H * 0.6 - th / 2, b: H * 0.4 - th / 2, l: (W - tw) / 2, r: (W - tw) / 2 };

    const a = slotHero.getBoundingClientRect();
    const b = slotLoad.getBoundingClientRect();
    dx = b.left - a.left;
    dy = b.top - a.top;
    h1Off = portrait ? 0 : Math.max(0, (tb.offsetWidth - h1.offsetWidth) / 2);

    fg.tb = mkFg(tb);
    fg.note = mkFg(note);
    fg.award = mkFg(award);
    fg.photo = mkFg(photo);
    fg.cta = mkFg(cta);
    fg.explore = mkFg(explore);

    const pr = panel.getBoundingClientRect();
    const rel = (sel: string): Rect => {
      const el = panel.querySelector(sel) as HTMLElement;
      const r = el.getBoundingClientRect();
      return { x: r.left - pr.left, y: r.top - pr.top, w: r.width, h: r.height };
    };
    S.t1 = rel(".s-title1 .t");
    S.t2 = rel(".s-title2 .t");
    S.c1 = rel(".s-copy1");
    S.c2 = rel(".s-copy2");
    S.d1 = rel(".s-disc1 .d");
    S.d2 = rel(".s-disc2 .d");
    S.l1 = rel(".s-tl1");
    S.l2 = rel(".s-tl2");
    S.r1 = rel(".s-tr1");
    S.r2 = rel(".s-tr2");
    S.k2 = rel(".s-k2");

    tcard.style.left = S.k2.x + "px";
    tcard.style.top = S.k2.y + "px";
    tcard.style.width = S.k2.w + "px";
    tcard.style.height = S.k2.h + "px";
    lastGrow = -1;
  }

  // ---------- state ----------
  let startTime: number | null = null;
  let introDone = reduce;
  let lastGrow = -1;
  let rotL = -12,
    rotR = 12,
    kc = 0;
  let prev = performance.now();
  let raf = 0;
  let barOn = false;
  let lastShot = -1;

  const setBar = (on: boolean) => {
    if (on === barOn) return;
    barOn = on;
    topbar?.classList.toggle("is-on", on);
    fab?.classList.toggle("is-on", on);
  };

  function applyFg(it: Fg, x: number, y: number, introOp: number, s: number) {
    // sharp at the top of the page; only starts blurring/fading as the user scrolls down
    const raw = (it.top + it.h / 2 - 0.1 * H) / (0.32 * H);
    const o = clamp(raw + Math.max(0, 1 - raw) - s / (0.32 * H));
    const op = introOp * o;
    const tr = `${x.toFixed(2)}px ${(y - s).toFixed(2)}px`;
    const fl = o < 1 ? `blur(${((1 - o) * 9).toFixed(2)}px)` : "none";
    const key = tr + "|" + op.toFixed(3) + "|" + fl;
    if (key === it.cache) return;
    it.cache = key;
    it.el.style.translate = tr;
    it.el.style.opacity = String(op);
    it.el.style.filter = fl;
    it.el.style.pointerEvents = op < 0.05 ? "none" : "";
  }

  function frame(now: number) {
    const dt = Math.min((now - prev) / 1000, 0.1);
    prev = now;
    lenis?.raf(now);
    const s = lenis ? lenis.scroll : window.scrollY;

    const t = reduce ? 99 : startTime === null ? -1 : (now - startTime) / 1000;

    // ----- intro values -----
    const grow = reduce ? 1 : growEase(clamp((t - 0.592) / (1.488 - 0.592)));
    const m = reduce ? 1 : easeInOutCubic(clamp((t - 0.96) / (1.488 - 0.96)));
    const cardE = reduce ? 1 : easeOutCubic(clamp((t - 1.168) / (1.488 - 1.168)));
    const noteE = reduce ? 1 : easeOutCubic(clamp((t - 1.232) / (1.6 - 1.232)));
    const capO = reduce ? 0 : 1 - clamp((t - 0.592) / (0.942 - 0.592));
    const glowO = reduce ? 0 : clamp(1 - grow * 1.6);

    if (!introDone && t >= 1.65) {
      introDone = true;
      lenis?.start();
    }

    // video clip + colours
    if (grow !== lastGrow) {
      lastGrow = grow;
      const k = 1 - grow;
      vid.style.setProperty("--ct", tileIn.t * k + "px");
      vid.style.setProperty("--cb", tileIn.b * k + "px");
      vid.style.setProperty("--cl", tileIn.l * k + "px");
      vid.style.setProperty("--cr", tileIn.r * k + "px");
      vid.style.setProperty("--cr0", 4 * k + "px");
      vid.style.setProperty("--shade", String(grow));
      glow.style.opacity = String(glowO);
      caption.style.opacity = String(capO);
      const cm = clamp(grow * 1.4);
      const c = INK.map((v) => Math.round(lerp(v, 255, cm)));
      stage.style.setProperty("--navc", `rgb(${c[0]},${c[1]},${c[2]})`);
    }
    // slow push-in on hero image
    const zoom = reduce ? 1 : 1 + 0.07 * (1 - Math.exp(-Math.max(t, 0) / 8));
    poster.style.transform = `scale(${zoom.toFixed(4)})`;

    // ----- hero foreground -----
    const cf = portrait ? 0 : clamp((m - 0.35) / 0.3);
    pc.style.opacity = String(1 - cf);
    pl.style.opacity = String(cf);
    h1.style.translate = `${((1 - m) * h1Off).toFixed(2)}px 0`;
    applyFg(fg.tb, dx * (1 - m), dy * (1 - m), 1, s);

    applyFg(fg.award, -(fg.award.left + fg.award.w + 20) * (1 - cardE), 0, 1, s);
    const px = portrait ? (W - fg.photo.left + 20) * (1 - cardE) : -(fg.photo.left + fg.photo.w + 20) * (1 - cardE);
    applyFg(fg.photo, px, 0, 1, s);
    applyFg(fg.note, 0, 12 * (1 - noteE), noteE, s);
    applyFg(fg.cta, 0, 12 * (1 - noteE), noteE, s);
    applyFg(fg.explore, 0, 0, 1, s);

    // photo montage: hard cuts every 2.08s
    let idx = 0,
      frac = 0;
    if (!reduce && t >= 1.168) {
      const e = t - 1.168;
      idx = Math.floor(e / 2.08) % shots.length;
      frac = (e % 2.08) / 2.08;
    }
    if (idx !== lastShot) {
      lastShot = idx;
      shots.forEach((el, i) => (el.style.opacity = i === idx ? "1" : "0"));
    }
    shots[idx].style.setProperty("--k", (1 + 0.06 * frac).toFixed(4));

    // ----- panel -----
    const top = Math.max(H - s, 0.09 * H);
    panel.style.transform = `translateY(${top.toFixed(2)}px)`;
    const g = clamp((s - 0.375 * H) / (0.535 * H));

    const f = 1 - Math.pow(1 - 0.14, dt * 60);

    // title
    {
      const x = lerp(S.t1.x, S.t2.x, g);
      const y = lerp(S.t1.y, S.t2.y, g);
      const sc = lerp(S.t1.h / S.t2.h, 1, g);
      pTitle.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${sc.toFixed(4)})`;
    }
    // copy
    {
      const x = lerp(S.c1.x, S.c2.x, g);
      const y = lerp(S.c1.y, S.c2.y, g);
      const tr = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px)`;
      const lo = clamp((g - 0.38) / 0.08);
      copyC.style.transform = tr;
      copyL.style.transform = tr;
      copyC.style.opacity = String(1 - lo);
      copyL.style.opacity = String(lo);
      copyC.style.pointerEvents = lo > 0.5 ? "none" : "";
      copyL.style.pointerEvents = lo > 0.5 ? "" : "none";
    }
    // discover
    pDisc.style.transform = `translate(${lerp(S.d1.x, S.d2.x, g).toFixed(2)}px,${lerp(S.d1.y, S.d2.y, g).toFixed(2)}px)`;

    // tiles
    rotL += (-12 * (1 - g) - rotL) * f;
    rotR += (12 * (1 - g) - rotR) * f;
    const place = (el: HTMLElement, a: Rect, b: Rect, rot: number) => {
      el.style.width = lerp(a.w, b.w, g).toFixed(2) + "px";
      el.style.height = lerp(a.h, b.h, g).toFixed(2) + "px";
      el.style.transform = `translate(${lerp(a.x, b.x, g).toFixed(2)}px,${lerp(a.y, b.y, g).toFixed(2)}px) rotate(${rot.toFixed(3)}deg)`;
    };
    place(tileL, S.l1, S.l2, rotL);
    place(tileR, S.r1, S.r2, rotR);

    // text card
    kc += (clamp((g - 0.3) / 0.6) - kc) * f;
    tcard.style.transform = `translateX(${((1 - easeOutCubic(kc)) * (W - S.k2.x + 30)).toFixed(2)}px)`;

    // content header + whatsapp fab appear once the content covers the stage
    setBar(s >= 1.91 * H - 90);

    raf = requestAnimationFrame(frame);
  }

  // ---------- navigation ----------
  function go(key: string) {
    let y = 0;
    if (key === "grid") y = 0.91 * H;
    else if (key !== "top") {
      const el = document.getElementById(key);
      if (!el) return;
      const cur = lenis ? lenis.scroll : window.scrollY;
      y = el.getBoundingClientRect().top + cur - 56;
    }
    if (lenis) lenis.scrollTo(y, { duration: 1.8 });
    else window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  }
  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest("[data-go]") as HTMLElement | null;
    if (!a) return;
    e.preventDefault();
    if (!introDone) return;
    go(a.dataset.go!);
  };
  document.addEventListener("click", onClick);

  // ---------- boot ----------
  measure();
  const onResize = () => measure();
  window.addEventListener("resize", onResize);
  document.fonts?.ready.then(measure).catch(() => {});

  const begin = () => {
    if (startTime !== null) return;
    startTime = performance.now();
    stage.classList.remove("pre");
  };
  if (!reduce) {
    const img = new Image();
    const ready = new Promise<void>((res) => {
      img.onload = () => res();
      img.onerror = () => res();
      img.src = heroUrl;
    });
    Promise.all([ready, document.fonts ? document.fonts.ready : Promise.resolve()]).then(() => begin());
    window.setTimeout(begin, 2500);
  } else {
    stage.classList.remove("pre");
  }

  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", onResize);
    document.removeEventListener("click", onClick);
    lenis?.destroy();
  };
}
