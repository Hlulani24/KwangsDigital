import React from "react";
import { Check, ArrowRight, Sparkles, Rocket, CalendarCheck, Crown } from "lucide-react";
import { href } from "../lib/router.js";
import { fmtMoney } from "../config.js";
import Tilt from "./Tilt.jsx";

const ICONS = [Sparkles, CalendarCheck, Crown, Rocket];

export default function PackageCard({ pkg, delay = 0, onChoose, selected = false }) {
  const priced = pkg.price != null && pkg.price !== "";
  const Icon = ICONS[delay % ICONS.length];
  const pop = !!pkg.popular;
  const body = (
    <div className={`relative flex h-full flex-col overflow-hidden rounded-3xl p-7 ${pop ? "sheen" : "border border-white/10"} ${selected ? "ring-2 ring-sun" : ""}`}
      style={{ background: pop
        ? "radial-gradient(120% 70% at 50% -10%, rgb(95 125 255 / .38), transparent 60%), linear-gradient(180deg,#10163a,#0a0e24)"
        : "radial-gradient(100% 60% at 50% -10%, rgb(124 77 255 / .16), transparent 60%), linear-gradient(180deg,#0e1330,#0a0e22)" }}>
      {pop && <span className="absolute right-5 top-5 rounded-full bg-gradient-to-r from-[#3d6bff] to-[#8b5cff] px-3 py-1 text-[0.62rem] font-extrabold uppercase tracking-widest text-white shadow-lg shadow-[#3d6bff]/40">Most popular</span>}
      <span className={`grid h-14 w-14 place-items-center rounded-2xl ${pop ? "bg-gradient-to-br from-[#3d6bff] to-[#8b5cff] text-white shadow-lg shadow-[#3d6bff]/40" : "bg-white/[0.07] text-sun"}`}><Icon size={26} /></span>
      <p className="mt-6 font-display text-sm font-bold uppercase tracking-[0.2em] text-sun">{pkg.name}</p>
      <p className="mt-3 font-display font-extrabold tracking-tight">
        {priced ? <span className="text-[2.5rem] leading-none text-white xl:text-[2.2rem] 2xl:text-[2.5rem]">{fmtMoney(pkg.price)}</span> : <span className="text-4xl text-white">Custom</span>}
        {priced && <span className="mt-1 block font-sans text-xs font-semibold tracking-normal text-bone/45">{pkg.priceNote || "once-off price"}</span>}
      </p>
      <p className="mt-3 inline-flex w-fit rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-xs font-semibold text-bone/80">{pkg.pageLabel || (pkg.pages ? `${pkg.pages} pages` : "Tailored scope")}</p>
      <p className="mt-4 text-sm leading-relaxed text-bone/65">{pkg.blurb}</p>
      <div className="my-6 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <ul className="flex-1 space-y-3 text-sm">
        {(pkg.features || []).map((f) => (
          <li key={f} className="flex gap-3 text-bone/85">
            <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${pop ? "bg-gradient-to-br from-[#3d6bff] to-[#8b5cff] text-white" : "bg-sun/20 text-sun"}`}><Check size={12} strokeWidth={3} /></span>
            {f}
          </li>
        ))}
      </ul>
      {onChoose ? (
        <button type="button" onClick={() => onChoose(pkg)} className={`${selected ? "btn-sun" : "btn-ghost"} mt-8 w-full`}>{selected ? <><Check size={16} /> Selected</> : "Choose this package"}</button>
      ) : (
        <a href={href(`book?package=${pkg.id}`)} className={`${pop ? "btn-sun" : "btn-ghost"} group/b mt-8 w-full`}>
          {priced ? "Get started" : "Request a quote"} <ArrowRight size={16} className="transition group-hover/b:translate-x-1" />
        </a>
      )}
    </div>
  );
  return (
    <div className="reveal h-full" data-d={delay || undefined} data-fx="zoom">
      <Tilt max={6} className={`h-full rounded-3xl ${pop ? "glow-border xl:-translate-y-3" : ""}`}>{body}</Tilt>
    </div>
  );
}
