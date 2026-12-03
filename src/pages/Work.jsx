import React, { useMemo, useState } from "react";
import { ArrowUpRight, Mail, Phone, Search } from "lucide-react";
import { useCollection } from "../lib/db.js";
import { useReveal } from "../hooks/useReveal.js";
import SiteThumb from "../components/SiteThumb.jsx";
import ClientMark from "../components/ClientMark.jsx";
import Marquee from "../components/Marquee.jsx";
import { href } from "../lib/router.js";

export default function Work() {
  const { items: clients } = useCollection("clients");
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const cats = useMemo(() => ["All", ...new Set(clients.map((c) => c.category).filter(Boolean))], [clients]);
  const shown = clients.filter((c) => (cat === "All" || c.category === cat) && (!q || `${c.name} ${c.blurb} ${(c.tags || []).join(" ")}`.toLowerCase().includes(q.toLowerCase())));
  useReveal([clients.length, cat, q]);

  return (
    <main className="page-in relative pt-[72px]">
      <div className="mesh absolute inset-x-0 top-0 -z-10 h-[560px]" />
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-16 md:px-8 md:pt-24">
        <p className="eyebrow text-sun">Our work &amp; clients</p>
        <h1 className="mt-3 max-w-4xl font-display text-[2.4rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl">
          {clients.length} live websites. <span className="grad-text">Real businesses.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-bone/70 md:text-lg">Every project below is live right now. Open any of them and try it on your phone.</p>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02] py-6">
        <Marquee>
          {clients.map((c) => (
            <span key={c.id} className="flex shrink-0 items-center gap-3 pr-6">
              <ClientMark client={c} size={34} rounded="rounded-lg" />
              <span className="whitespace-nowrap font-display text-sm font-bold text-bone/80">{c.name}</span>
            </span>
          ))}
        </Marquee>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="no-scrollbar flex gap-2 overflow-x-auto" role="group" aria-label="Filter by category">
            {cats.map((c) => <button key={c} className="chip shrink-0 !rounded-full !py-2" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
          </div>
          <label className="relative w-full sm:w-64">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-bone/40" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects" className="field !rounded-full !pl-11" aria-label="Search projects" />
          </label>
        </div>

        {!shown.length ? (
          <p className="mt-16 text-center text-bone/50">No projects match that. Try another category.</p>
        ) : (
          <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((c, i) => (
              <article key={c.id} className="group reveal" data-d={i % 3}>
                <a href={c.url || undefined} target="_blank" rel="noreferrer" aria-label={`Open ${c.name}`} className="block"><SiteThumb client={c} /></a>
                <div className="mt-5 flex items-center gap-3">
                  <ClientMark client={c} size={44} rounded="rounded-xl" />
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate font-display text-lg font-bold">{c.name}</h2>
                    <p className="text-xs font-semibold uppercase tracking-wider text-sun">{c.category}</p>
                  </div>
                  {c.url && <a href={c.url} target="_blank" rel="noreferrer" aria-label={`Visit ${c.name}`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 transition hover:border-sun hover:bg-sun"><ArrowUpRight size={17} /></a>}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-bone/60">{c.blurb}</p>
                {!!c.tags?.length && <div className="mt-3 flex flex-wrap gap-1.5">{c.tags.map((t) => <span key={t} className="rounded-full bg-white/[0.07] px-2.5 py-1 text-[0.68rem] font-medium text-bone/70">{t}</span>)}</div>}
                {(c.phone || c.email) && (
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 border-t border-white/10 pt-3 text-xs text-bone/60">
                    {c.phone && <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="flex items-center gap-1.5 hover:text-white"><Phone size={12} /> {c.phone}</a>}
                    {c.email && <a href={`mailto:${c.email}`} className="flex items-center gap-1.5 hover:text-white"><Mail size={12} /> {c.email}</a>}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
        <div className="reveal mt-20 text-center">
          <p className="font-display text-2xl font-bold md:text-3xl">Want your business here next?</p>
          <a href={href("book")} className="btn-sun mt-6 !px-8 !py-4 text-base">Book a free call</a>
        </div>
      </section>
    </main>
  );
}
