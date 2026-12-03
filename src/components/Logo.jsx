import React from "react";
import { href } from "../lib/router.js";

export function LogoMark({ size = 40, className = "" }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cd-g" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3D6BFF" />
          <stop offset=".6" stopColor="#7C4DFF" />
          <stop offset="1" stopColor="#9B5CFF" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#cd-g)" />
      <rect width="64" height="64" rx="18" fill="none" stroke="#fff" strokeOpacity=".18" />
      <circle cx="30" cy="32" r="14.5" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeDasharray="68 91" transform="rotate(45 30 32)" />
      <circle cx="47.5" cy="32" r="4.2" fill="#22D3C5" />
    </svg>
  );
}

export default function Logo({ size = 40, link = true, stacked = false }) {
  const inner = (
    <span className={`flex items-center ${stacked ? "flex-col gap-3 text-center" : "gap-3"}`}>
      <LogoMark size={size} />
      <span className="leading-none">
        <span className="block font-display text-[1.35rem] font-extrabold tracking-tight text-white">
          Chuks<span className="text-sun">.</span>
        </span>
        <span className="mt-1 block font-display text-[0.6rem] font-bold uppercase tracking-[0.42em] text-bone/60">Design Solution</span>
      </span>
    </span>
  );
  return link ? (
    <a href={href()} aria-label="Chuks Designs — home">
      {inner}
    </a>
  ) : (
    inner
  );
}
