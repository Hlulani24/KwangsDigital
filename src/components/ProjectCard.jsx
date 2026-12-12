import React from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import SiteThumb from "./SiteThumb.jsx";
import ClientMark from "./ClientMark.jsx";
import Tilt from "./Tilt.jsx";

/** Showcase card for one client website: tilt, spotlight, "visit live" overlay, contacts. */
export default function ProjectCard({ client: c, delay = 0, full = false }) {
  const Wrap = c.url ? "a" : "div";
  const wrapProps = c.url ? { href: c.url, target: "_blank", rel: "noreferrer", "aria-label": `Open ${c.name}` } : {};
  return (
    <article className="group reveal" data-d={delay} data-fx="zoom">
      <Tilt max={5} className="rounded-[1.6rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-3 transition-colors duration-300 hover:border-sun/50">
        <Wrap {...wrapProps} className="relative block overflow-hidden rounded-2xl">
          <SiteThumb client={c} />
          {c.url && (
            <span className="pointer-events-none absolute inset-0 grid place-items-center bg-[#060814]/55 opacity-0 backdrop-blur-[2px] transition duration-300 group-hover:opacity-100">
              <span className="btn-sun translate-y-3 !py-3 transition duration-300 group-hover:translate-y-0">Visit live site <ArrowUpRight size={16} /></span>
            </span>
          )}
          <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-wider text-white backdrop-blur">{c.category}</span>
        </Wrap>
        <div className="flex items-center gap-3 px-2 pb-1 pt-4">
          <ClientMark client={c} size={44} rounded="rounded-xl" />
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-display text-lg font-bold">{c.name}</h3>
            <p className="flex items-center gap-1.5 text-xs text-bone/50"><span className="pulse-dot h-1.5 w-1.5 rounded-full bg-teal" /> Live website</p>
          </div>
          {c.url && <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 transition group-hover:border-sun group-hover:bg-sun"><ArrowUpRight size={17} /></span>}
        </div>
        {full && (
          <div className="px-2 pb-2">
            <p className="mt-2 text-sm leading-relaxed text-bone/60">{c.blurb}</p>
            {!!c.tags?.length && <div className="mt-3 flex flex-wrap gap-1.5">{c.tags.map((t) => <span key={t} className="rounded-full bg-white/[0.07] px-2.5 py-1 text-[0.68rem] font-medium text-bone/70">{t}</span>)}</div>}
            {(c.phone || c.email) && (
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 border-t border-white/10 pt-3 text-xs text-bone/60">
                {c.phone && <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="relative z-10 flex items-center gap-1.5 hover:text-white"><Phone size={12} /> {c.phone}</a>}
                {c.email && <a href={`mailto:${c.email}`} className="relative z-10 flex items-center gap-1.5 hover:text-white"><Mail size={12} /> {c.email}</a>}
              </div>
            )}
          </div>
        )}
      </Tilt>
    </article>
  );
}
