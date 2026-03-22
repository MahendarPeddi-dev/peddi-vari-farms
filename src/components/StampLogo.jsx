// ─── StampLogo.jsx ─────────────────────────────────────────────
// A round "stamp-style" badge logo for Peddi Vari Farms.

import React from "react";

export default function StampLogo({ size = "md", light = false }) {
  const sizes = {
    sm: { outer: 56,  inner: 44,  title: "text-[9px]",  sub: "text-[5px]"  },
    md: { outer: 80,  inner: 64,  title: "text-[12px]", sub: "text-[7px]"  },
    lg: { outer: 120, inner: 96,  title: "text-[17px]", sub: "text-[10px]" },
  };
  const s = sizes[size];

  const navyBg  = light ? "bg-white"        : "bg-navy";
  const textCol = light ? "text-navy"        : "text-white";
  const border  = light ? "border-farm-gold" : "border-farm-gold";
  const outline = light ? "outline-farm-gold/60" : "outline-farm-gold/60";

  return (
    <div
      className={`stamp-badge ${navyBg} ${border} ${outline} flex-shrink-0`}
      style={{
        width: s.outer,
        height: s.outer,
        border: `2.5px solid #f9a825`,
        outline: `1.5px dashed #f9a825`,
        outlineOffset: 3,
      }}
    >
      {/* Decorative top arc text */}
      <svg
        width={s.inner}
        height={s.inner / 2}
        viewBox="0 0 80 40"
        className="absolute top-2"
        style={{ top: size === "sm" ? 5 : 7 }}
      >
        <path id="arc-top" d="M 10,38 A 34,34 0 0,1 70,38" fill="none" />
        <text
          className={`font-sans font-semibold fill-farm-gold`}
          style={{ fontSize: size === "lg" ? 9 : 7, letterSpacing: 1.5, fill: "#f9a825" }}
        >
          <textPath href="#arc-top" startOffset="50%" textAnchor="middle">
            SINCE 2024 • TELANGANA
          </textPath>
        </text>
      </svg>

      {/* Brand name */}
      <div className="flex flex-col items-center z-10 mt-1">
        <span
          className={`font-serif font-extrabold ${textCol} leading-none tracking-wider uppercase`}
          style={{ fontSize: s.title.replace("text-[","").replace("]","") }}
        >
          <span style={{ color: "#f9a825" }}>PEDDI</span>
        </span>
        <span
          className={`font-serif font-semibold ${textCol} leading-none tracking-widest uppercase`}
          style={{ fontSize: s.title.replace("text-[","").replace("]","") }}
        >
          VARI
        </span>
        <div className="w-full border-t border-farm-gold/60 my-0.5" />
        <span
          className={`font-sans font-semibold uppercase tracking-widest`}
          style={{ color: "#f9a825", fontSize: s.sub.replace("text-[","").replace("]","") }}
        >
          FARMS
        </span>
      </div>

      {/* Bottom arc */}
      <svg
        width={s.inner}
        height={s.inner / 2}
        viewBox="0 0 80 40"
        className="absolute"
        style={{ bottom: size === "sm" ? 4 : 6 }}
      >
        <path id="arc-bot" d="M 10,2 A 34,34 0 0,0 70,2" fill="none" />
        <text style={{ fontSize: 6.5, fill: "#f9a825", letterSpacing: 1.2 }}>
          <textPath href="#arc-bot" startOffset="50%" textAnchor="middle">
            మా పొలం నుండి మీ ఇంటికి
          </textPath>
        </text>
      </svg>
    </div>
  );
}
