import type { CSSProperties } from "react";
import { ZENI_SYMBOL_PATHS, ZENI_SYMBOL_VIEWBOX } from "@/lib/zeni-symbol";

// The badge is drawn on a 300×380 grid and scaled. It uses only inline styles,
// flex layout and plain SVG shapes, so the same JSX renders in the browser and
// in Satori (next/og) for the server-made PNGs (LinkedIn badge, link preview,
// Slack certificate). Keep it that way: no Tailwind classes, no CSS filters,
// no SVG <text> (Satori doesn't draw it), and every multi-child div is flex.

const BASE_W = 300;
const BASE_H = 380;
// The ribbon's folded ends hang 36px past each side of the shield.
const OVERHANG = 36;

const SHIELD =
  "M24 0 H276 Q300 0 300 24 V262 Q300 286 279 299 L163 371 Q150 379 137 371 L21 299 Q0 286 0 262 V24 Q0 0 24 0 Z";

export function CertificateBadge({
  title,
  year,
  scale = 1,
  idPrefix = "zu-badge",
}: {
  /** Shown large on the badge, e.g. the course category ("AI Accountant"). */
  title: string;
  year: number;
  scale?: number;
  /** Keeps SVG gradient ids unique if two badges share a page. */
  idPrefix?: string;
}) {
  const s = (n: number) => Math.round(n * scale * 100) / 100;
  const titleSize = title.length > 16 ? 24 : title.length > 13 ? 27 : 30;
  const edge = `${idPrefix}-edge`;
  const fill = `${idPrefix}-fill`;

  const label: CSSProperties = {
    display: "flex",
    fontWeight: 700,
    textTransform: "uppercase",
  };

  return (
    <div style={{ position: "relative", display: "flex", width: s(BASE_W), height: s(BASE_H) }}>
      <svg
        width={s(BASE_W + OVERHANG * 2)}
        height={s(BASE_H)}
        viewBox={`${-OVERHANG} 0 ${BASE_W + OVERHANG * 2} ${BASE_H}`}
        style={{ position: "absolute", left: s(-OVERHANG), top: 0 }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={edge} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9FF2E0" />
            <stop offset="0.55" stopColor="#FFC174" />
            <stop offset="1" stopColor="#9FF2E0" />
          </linearGradient>
          <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#EEF4F3" />
          </linearGradient>
        </defs>
        <path d={SHIELD} fill={`url(#${edge})`} />
        <path d={SHIELD} fill={`url(#${fill})`} transform="translate(6 6) scale(0.96 0.958)" />
        <path
          d={SHIELD}
          fill="none"
          stroke="rgba(22,35,36,0.12)"
          strokeWidth="1.5"
          transform="translate(16 16) scale(0.893 0.9)"
        />
        {/* Ribbon: folded ends first so the band sits on top of them. */}
        <path d="M-30 216 L-10 216 L-10 262 L-30 262 L-19 239 Z" fill="#4CC6A2" />
        <path d="M330 216 L310 216 L310 262 L330 262 L319 239 Z" fill="#4CC6A2" />
        <path d="M-10 260 L6 272 L6 260 Z" fill="#2E8F73" />
        <path d="M310 260 L294 272 L294 260 Z" fill="#2E8F73" />
        <rect x="-10" y="206" width="320" height="54" rx="3" fill="#6FE0BF" />
      </svg>

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: s(BASE_W),
          height: s(BASE_H),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          color: "#162324",
          fontFamily: "Manrope, var(--font-manrope), sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: s(30),
            width: s(66),
            height: s(66),
            borderRadius: 999,
            background: "#162324",
            boxShadow: `0 0 0 ${s(4)}px #E9F0F0`,
          }}
        >
          <svg width={s(36)} height={s(36)} viewBox={ZENI_SYMBOL_VIEWBOX} fill="#97C3B9" aria-hidden="true">
            {ZENI_SYMBOL_PATHS.map((d) => (
              <path key={d.slice(0, 16)} d={d} />
            ))}
          </svg>
        </div>
        <div style={{ ...label, marginTop: s(14), fontSize: s(11.5), letterSpacing: s(2.5), color: "#5A6465" }}>
          Zeni University
        </div>
        <div
          style={{
            display: "flex",
            marginTop: s(12),
            height: s(36),
            alignItems: "center",
            fontSize: s(titleSize),
            fontWeight: 700,
            letterSpacing: s(-0.9),
            whiteSpace: "nowrap",
          }}
        >
          {title}
        </div>
        <div
          style={{
            ...label,
            marginTop: s(36),
            height: s(54),
            alignItems: "center",
            fontSize: s(22),
            letterSpacing: s(4.4),
            color: "#162324",
          }}
        >
          Certified
        </div>
        <div style={{ ...label, marginTop: s(18), fontSize: s(11), letterSpacing: s(1.8), color: "#6E7778" }}>
          Class of
        </div>
        <div
          style={{
            display: "flex",
            marginTop: s(6),
            fontSize: s(26),
            fontWeight: 700,
            color: "#B8741F",
          }}
        >
          {String(year)}
        </div>
      </div>
    </div>
  );
}
