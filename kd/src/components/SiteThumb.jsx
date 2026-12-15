import React from "react";
import ClientMark, { pairFor } from "./ClientMark.jsx";

const host = (u = "") => u.replace(/^https?:\/\//i, "").replace(/\/.*$/, "").toLowerCase();

/** Browser-window preview of a client's site: screenshot if uploaded, otherwise a branded layout sketch. */
export default function SiteThumb({ client, className = "" }) {
  const shot = client.shot?.[0]?.src;
  const [a, b] = pairFor(client.name);
  return (
    <div className={`mock overflow-hidden rounded-2xl border border-white/15 bg-[#0b0f22] shadow-2xl shadow-black/50 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.06] px-3 py-2">
        <i className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <i className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <i className="h-2 w-2 rounded-full bg-[#28c840]" />
        <span className="ml-2 flex-1 truncate rounded-md bg-black/30 px-2.5 py-0.5 text-[0.62rem] text-bone/50">{host(client.url) || "yourbusiness.co.za"}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        {shot ? (
          <img src={shot} alt={`${client.name} website`} className="shot-scroll h-full w-full object-cover object-top" loading="lazy" />
        ) : (
          <div className="absolute inset-0 p-4" style={{ background: `radial-gradient(120% 90% at 100% 0%, ${b}55, transparent 60%), radial-gradient(90% 80% at 0% 100%, ${a}44, transparent 60%), #0b0f22` }}>
            <div className="flex items-center justify-between">
              <ClientMark client={client} size={34} rounded="rounded-xl" />
              <span className="flex gap-1.5">{[0, 1, 2].map((i) => <i key={i} className="h-1 w-6 rounded-full bg-white/25" />)}</span>
            </div>
            <p className="mt-5 line-clamp-2 max-w-[78%] font-display text-[1.05rem] font-extrabold leading-tight text-white">{client.name}</p>
            <div className="mt-3 space-y-1.5">
              <i className="block h-1.5 w-[60%] rounded-full bg-white/25" />
              <i className="block h-1.5 w-[44%] rounded-full bg-white/15" />
            </div>
            <span className="mt-4 inline-block rounded-full px-3 py-1 text-[0.55rem] font-bold text-white" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>View site</span>
            <div className="absolute -bottom-6 -right-4 grid w-[48%] grid-cols-2 gap-1.5 opacity-90">
              {[0, 1, 2, 3].map((i) => <i key={i} className="aspect-[4/3] rounded-lg bg-white/10" />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
