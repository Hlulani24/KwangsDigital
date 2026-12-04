import React from "react";
import { ArrowRight, GraduationCap, Hammer, HeartHandshake, MapPin, Sparkles } from "lucide-react";
import { href } from "../lib/router.js";
import { useReveal } from "../hooks/useReveal.js";
import { useCollection } from "../lib/db.js";
import Counter from "../components/Counter.jsx";
import { BRAND, SKILLS } from "../config.js";

const VALUES = [
  { icon: Sparkles, t: "Modern & polished", d: "Designs that feel premium, with smooth animations that never get in the way." },
  { icon: Hammer, t: "Built to last", d: "Real databases, secure logins and clean code, not a template that breaks." },
  { icon: HeartHandshake, t: "You stay in control", d: "A simple dashboard so you can edit your own content, without calling a developer." },
];

export default function About() {
  const { items: clients } = useCollection("clients");
  useReveal([clients.length]);
  return (
    <main className="page-in relative pt-[72px]">
      <div className="mesh absolute inset-x-0 top-0 -z-10 h-[700px]" />
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-14 md:grid-cols-[1fr_1fr] md:px-8 md:pt-20">
        <div className="relative order-2 mx-auto w-full max-w-[420px] md:order-1">
          <div className="blob absolute left-1/2 top-[10%] -z-10 h-[75%] w-[90%] -translate-x-1/2 rounded-full bg-gradient-to-br from-[#3d6bff] via-[#7c4dff] to-[#22d3c5] opacity-60 blur-[60px]" />
          <img src="/images/chuks.webp" alt="Chuks, founder of Kwangs Digital" width="760" height="1351" loading="lazy" className="relative mx-auto h-[500px] w-auto object-contain object-top" style={{ WebkitMaskImage: "linear-gradient(180deg,#000 74%,transparent)", maskImage: "linear-gradient(180deg,#000 74%,transparent)" }} />
          <div className="glass absolute bottom-[10%] right-0 rounded-2xl px-5 py-4 shadow-2xl">
            <p className="font-display text-3xl font-extrabold leading-none"><Counter to={Math.max(clients.length, 1)} suffix="+" /></p>
            <p className="mt-1 text-xs text-bone/60">live websites built</p>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <p className="eyebrow text-sun">About</p>
          <h1 className="mt-3 font-display text-5xl font-extrabold leading-[1.02] tracking-tight md:text-6xl">Hi, I'm <span className="grad-text">Chuks.</span></h1>
          <p className="mt-6 text-bone/75 md:text-lg">I'm {BRAND.owner}, a full-stack developer and the person behind {BRAND.name}. I hold a BSc in Computer Science from the University of Venda and I turn what small businesses need into clean, fast websites and booking systems.</p>
          <p className="mt-4 text-bone/65">I've delivered live systems across healthcare, fashion, tattoo studios, salons, entertainment and social platforms, and I also built enterprise software during a 12-month internship at DTBI Solutions. Every site I build runs on real users, real data and real business logic.</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-bone/55"><MapPin size={15} className="text-sun" /> South Africa · working with clients nationwide</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={href("book")} className="btn-sun">Book a free call <ArrowRight size={16} /></a>
            <a href={href("work")} className="btn-ghost">See my work</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {VALUES.map(({ icon: Icon, t, d }, i) => (
            <div key={t} className="card reveal p-7" data-d={i}>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sun/15 text-sun"><Icon size={22} /></span>
              <h2 className="mt-5 font-display text-xl font-bold">{t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-bone/60">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02] py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-2 md:px-8">
          <div className="reveal">
            <p className="eyebrow text-sun">Background</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-5xl">Experience you can trust.</h2>
            <ol className="mt-8 space-y-6 border-l border-white/15 pl-6">
              {[
                ["BSc Computer Science", "University of Venda", GraduationCap],
                ["Independent freelance developer", "Direct client work, from clinics to clothing brands", Hammer],
                ["Internship · DTBI Solutions", "Aug 2025 – Aug 2026: enterprise HR system, frontend lead", Sparkles],
              ].map(([t, d, Icon]) => (
                <li key={t} className="relative">
                  <span className="absolute -left-[2.15rem] top-0.5 grid h-7 w-7 place-items-center rounded-full bg-ink ring-1 ring-sun/60"><Icon size={13} className="text-sun" /></span>
                  <p className="font-display text-lg font-bold">{t}</p>
                  <p className="text-sm text-bone/55">{d}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="reveal" data-d="1">
            <p className="eyebrow text-sun">Toolbox</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-5xl">What I build with.</h2>
            <div className="mt-8 flex flex-wrap gap-2">
              {SKILLS.map((s) => <span key={s} className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-medium text-bone/80">{s}</span>)}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
