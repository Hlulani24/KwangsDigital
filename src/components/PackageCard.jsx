import React from "react";
import { Check, ArrowRight } from "lucide-react";
import { href } from "../lib/router.js";
import { fmtMoney } from "../config.js";

export default function PackageCard({ pkg, delay = 0, onChoose, selected = false }) {
  const priced = pkg.price != null && pkg.price !== "";
  const body = (
    <div className={`relative flex h-full flex-col rounded-3xl bg-[#0b0f22] p-7 ${pkg.popular ? "" : "border border-white/10"} ${selected ? "ring-2 ring-sun" : ""}`}>
      {pkg.popular && <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-[#3d6bff] to-[#8b5cff] px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-white">Most popular</span>}
      <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-sun">{pkg.name}</p>
      <p className="mt-4 font-display text-5xl font-extrabold tracking-tight">
        {priced ? <>{fmtMoney(pkg.price)}</> : <span className="text-4xl">Custom</span>}
      </p>
      <p className="mt-1 text-sm font-semibold text-bone/55">{pkg.pageLabel || (pkg.pages ? `${pkg.pages} pages` : "")}</p>
      <p className="mt-4 text-sm leading-relaxed text-bone/65">{pkg.blurb}</p>
      <ul className="mt-6 flex-1 space-y-3 text-sm">
        {(pkg.features || []).map((f) => (
          <li key={f} className="flex gap-3 text-bone/85">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sun/20 text-sun"><Check size={12} strokeWidth={3} /></span>
            {f}
          </li>
        ))}
      </ul>
      {onChoose ? (
        <button type="button" onClick={() => onChoose(pkg)} className={`${selected ? "btn-sun" : "btn-ghost"} mt-8 w-full`}>{selected ? <><Check size={16} /> Selected</> : "Choose this package"}</button>
      ) : (
        <a href={href(`book?package=${pkg.id}`)} className={`${pkg.popular ? "btn-sun" : "btn-ghost"} mt-8 w-full`}>
          {priced ? "Get started" : "Request a quote"} <ArrowRight size={16} />
        </a>
      )}
    </div>
  );
  return (
    <div className={`reveal ${pkg.popular ? "glow-border" : ""} rounded-3xl`} data-d={delay || undefined}>
      {body}
    </div>
  );
}
