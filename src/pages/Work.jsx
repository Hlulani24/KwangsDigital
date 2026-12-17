import React, { useMemo, useState } from "react";
import { ArrowUpRight, Mail, Phone, Search } from "lucide-react";
import { useCollection } from "../lib/db.js";
import { useReveal } from "../hooks/useReveal.js";
import ProjectCard from "../components/ProjectCard.jsx";
import ClientMark from "../components/ClientMark.jsx";
import Marquee from "../components/Marquee.jsx";
import { href } from "../lib/router.js";
import { waLink } from "../config.js";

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
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((c, i) => <ProjectCard key={c.id} client={c} delay={i % 3} full />)}
          </div>
        )}
        <div className="reveal mt-20 text-center">
          <p className="font-display text-2xl font-bold md:text-3xl">Want your business here next?</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3"><a href={href("book")} className="btn-sun !px-8 !py-4 text-base">Request a free quote</a><a href={waLink()} target="_blank" rel="noreferrer" className="btn-ghost !px-8 !py-4 text-base">Message us on WhatsApp</a></div>
        </div>
      </section>
    </main>
  );
}
