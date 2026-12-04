import React from "react";
import { href } from "../lib/router.js";

export function LogoMark({ size = 40, className = "" }) {
  return <img src="/images/kd-mark.png" alt="" width={size * 1.2} height={size} className={`object-contain ${className}`} style={{ height: size, width: "auto" }} />;
}

export default function Logo({ size = 40, link = true, stacked = false }) {
  const inner = (
    <span className={`flex items-center ${stacked ? "flex-col gap-3 text-center" : "gap-3"}`}>
      <LogoMark size={size} />
      <span className="leading-none">
        <span className="block font-display text-[1.35rem] font-extrabold tracking-tight text-white">
          Kwangs
        </span>
        <span className="mt-1 block font-display text-[0.6rem] font-bold uppercase tracking-[0.42em] text-bone/60">Digital</span>
      </span>
    </span>
  );
  return link ? (
    <a href={href()} aria-label="Kwangs Digital — home">
      {inner}
    </a>
  ) : (
    inner
  );
}
