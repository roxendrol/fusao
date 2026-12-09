import type { CSSProperties } from "react";

export function Arrow({ className = "arrow", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 34 10" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <path d="M0 5H33M28.5 1l4.5 4-4.5 4" />
    </svg>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ArrowUpRight() {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" />
    </svg>
  );
}
export function ArrowRightSmall() {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M1.5 6h9M7 2.5 10.5 6 7 9.5" />
    </svg>
  );
}
export function Plus() {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M6 1.5v9M1.5 6h9" />
    </svg>
  );
}

/** Marca inspirada na serra circular com veios de madeira (monocromática). */
export function SawMark({ className }: { className?: string }) {
  const teeth = 24;
  const step = (Math.PI * 2) / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step - Math.PI / 2;
    const p = (ang: number, r: number) => `${(Math.cos(ang) * r).toFixed(2)},${(Math.sin(ang) * r).toFixed(2)}`;
    pts.push(p(a, 40), p(a + step * 0.22, 48.5), p(a + step * 0.95, 41));
  }
  const d = `M${pts.join("L")}Z M37,0 A37,37 0 1,0 -37,0 A37,37 0 1,0 37,0Z`;
  return (
    <svg className={className} viewBox="-50 -50 100 100" aria-hidden="true">
      <defs>
        <clipPath id="saw-clip">
          <circle r="31" />
        </clipPath>
      </defs>
      <path d={d} fill="currentColor" fillRule="evenodd" />
      <circle r="33.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <g clipPath="url(#saw-clip)" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
        <path d="M-32 -18 C-18 -26 -6 -12 8 -20 S 26 -26 34 -18" />
        <path d="M-32 -6 C-18 -14 -4 2 10 -8 S 28 -12 34 -4" />
        <path d="M-32 8 C-20 2 -8 16 6 6" />
        <path d="M-32 20 C-18 14 -6 28 10 22 S 28 24 34 18" />
        <path d="M10 6 C 20 -2 26 6 22 14 C 18 22 6 20 6 12 C 6 6 14 4 16 9" />
      </g>
    </svg>
  );
}

/** Ramo de louro: caule curvo com cinco pares de folhas. */
export function Laurel({ className }: { className?: string }) {
  const P = [
    [30, 60],
    [6, 46],
    [6, 20],
    [24, 2],
  ];
  const bez = (t: number) => {
    const m = 1 - t;
    const x = m * m * m * P[0][0] + 3 * m * m * t * P[1][0] + 3 * m * t * t * P[2][0] + t * t * t * P[3][0];
    const y = m * m * m * P[0][1] + 3 * m * m * t * P[1][1] + 3 * m * t * t * P[2][1] + t * t * t * P[3][1];
    const dx = 3 * m * m * (P[1][0] - P[0][0]) + 6 * m * t * (P[2][0] - P[1][0]) + 3 * t * t * (P[3][0] - P[2][0]);
    const dy = 3 * m * m * (P[1][1] - P[0][1]) + 6 * m * t * (P[2][1] - P[1][1]) + 3 * t * t * (P[3][1] - P[2][1]);
    return { x, y, a: (Math.atan2(dy, dx) * 180) / Math.PI };
  };
  const leaves = [0.22, 0.38, 0.54, 0.7, 0.86].map((t) => bez(t));
  return (
    <svg className={className} viewBox="0 0 46 62" fill="none" stroke="#f3e7d5" strokeWidth="1.3" aria-hidden="true">
      <path d="M30 60 C 6 46, 6 20, 24 2" />
      {leaves.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a})`}>
          <ellipse cx="6" cy="-4.2" rx="6" ry="2.3" transform="rotate(-28 0 -2)" />
          <ellipse cx="6" cy="4.2" rx="6" ry="2.3" transform="rotate(28 0 2)" />
        </g>
      ))}
    </svg>
  );
}
