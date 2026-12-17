import React from "react";
import { ArrowRight, Clock, Eye, GraduationCap, KeyRound, Users, Hammer, HeartHandshake, MapPin, Music, Sparkles, Sprout, Truck, Wrench } from "lucide-react";
import { href } from "../lib/router.js";
import { useReveal } from "../hooks/useReveal.js";
import { useCollection } from "../lib/db.js";
import Counter from "../components/Counter.jsx";
import Tilt from "../components/Tilt.jsx";
import { BRAND, SKILLS, waLink } from "../config.js";

const VALUES = [
  { icon: Sparkles, t: "Ideas into live versions", d: "We turn what's in your head into a real website, shop or system your customers can use today." },
  { icon: HeartHandshake, t: "Client satisfaction first", d: "Our focus is helping you meet your daily objectives with services that are simple and dependable." },
  { icon: Hammer, t: "Fast, from anywhere", d: "Customers reach you easily, understand what you offer, and order fast, at any time, from any device." },
];

const CLAN = [
  [Hammer, "Building"], [Wrench, "Plumbing"], [Sprout, "Gardening"], [Truck, "Transport"], [Music, "Music"],
];

export default function About() {
  const { items: clients } = useCollection("clients");
  const { items: team } = useCollection("team");
  useReveal([clients.length, team.length]);
  return (
    <main className="page-in relative overflow-x-clip pt-[72px]">
      <div className="mesh absolute inset-x-0 top-0 -z-10 h-[700px]" />
      <section className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] items-center gap-10 px-5 pb-16 pt-14 md:grid-cols-[1fr_1fr] md:px-8 md:pt-20">
        <div className="relative order-2 mx-auto w-full max-w-[420px] md:order-1">
          <div className="blob absolute left-1/2 top-[10%] -z-10 h-[75%] w-[90%] -translate-x-1/2 rounded-full bg-gradient-to-br from-[#3d6bff] via-[#7c4dff] to-[#22d3c5] opacity-60 blur-[60px]" />
          <div className="hero-logo-wrap" aria-hidden="true">
            <span className="hero-ring r1" /><span className="hero-ring r2" /><span className="hero-ring r3" />
            <span className="hero-core" />
            <img src="/images/kd-mark.png" alt="" className="hero-logo" width="300" height="250" />
          </div>
          <div className="glass absolute bottom-[4%] right-0 rounded-2xl px-5 py-4 shadow-2xl">
            <p className="font-display text-3xl font-extrabold leading-none"><Counter to={Math.max(clients.length, 1)} suffix="+" /></p>
            <p className="mt-1 text-xs text-bone/60">live websites built</p>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <p className="eyebrow text-sun">Our story</p>
          <h1 className="mt-3 font-display text-[1.95rem] font-extrabold leading-[1.1] tracking-tight min-[400px]:text-[2.3rem] sm:text-5xl md:text-6xl break-words">Built on the name <span className="grad-text">Makwanga.</span></h1>
          <p className="mt-6 text-bone/75 md:text-lg">{BRAND.name} is founded by {BRAND.owner} and built on the name Makwanga, our clan name. For generations, the Makwanga family has been known for skill, hard work and talent across building, plumbing, gardening, transport and music.</p>
          <p className="mt-4 text-bone/70">{BRAND.name} carries that same spirit into the digital world: <strong className="text-white">we build websites and systems with the same pride our family puts into everything it makes.</strong></p>
          <p className="mt-4 flex items-center gap-2 text-sm text-bone/55"><MapPin size={15} className="text-sun" /> South Africa · working with clients nationwide</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={href("book")} className="btn-sun">Request a free quote <ArrowRight size={16} /></a>
            <a href={waLink()} target="_blank" rel="noreferrer" className="btn-ghost">Message us on WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <div className="reveal card p-7 md:p-10">
          <p className="eyebrow text-sun">The Makwanga spirit</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {CLAN.map(([Icon, t]) => <span key={t} className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] py-2.5 pl-3 pr-5 font-display text-sm font-bold"><span className="grid h-8 w-8 place-items-center rounded-full bg-sun/20 text-sun"><Icon size={16} /></span>{t}</span>)}
            <span className="flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#3d6bff] to-[#8b5cff] py-2.5 pl-3 pr-5 font-display text-sm font-bold"><span className="grid h-8 w-8 place-items-center rounded-full bg-white/20"><Sparkles size={16} /></span>Digital</span>
          </div>
          <div className="mt-8 grid gap-6 text-bone/75 md:grid-cols-2">
            <p>We specialise in turning ideas into live versions. We design and build websites, online shops and digital systems that help businesses present themselves professionally and serve their customers simply and quickly.</p>
            <p>We are committed to growing businesses digitally, so your customers can reach you easily, understand what you offer, and order your services fast, from anywhere, at any time.</p>
          </div>
        </div>
      </section>


      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <p className="reveal eyebrow text-sun">What you can expect</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Clock, "A reply within 24 hours", "Every quote request and message gets a personal answer."],
            [Eye, "A preview before we build", "You see how your site will look and approve it first."],
            [KeyRound, "You stay in control", "A simple dashboard so you can change prices, photos and bookings yourself."],
            [Users, "One team, start to finish", "The person you speak to on the call is the person who builds your site."],
          ].map(([Icon, t, d], i) => (
            <div key={t} className="reveal" data-d={i} data-fx="zoom"><Tilt max={7} className="card h-full p-6">
              <Icon size={22} className="text-sun" />
              <h3 className="mt-4 font-display text-lg font-bold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-bone/60">{d}</p>
            </Tilt></div>
          ))}
        </div>
      </section>

      {!!team.length && (
        <section className="relative overflow-hidden border-y border-white/10 bg-white/[0.02] py-20 md:py-28">
          <div className="orb -left-24 top-10 h-72 w-72 bg-[#3d6bff]/25" />
          <div className="relative mx-auto max-w-7xl px-5 md:px-8">
            <p className="reveal eyebrow text-sun">The people behind it</p>
            <h2 className="reveal mt-3 font-display text-4xl font-extrabold tracking-tight md:text-6xl" data-d="1">Meet the <span className="grad-text">team.</span></h2>
            <div className="mt-12 flex flex-wrap justify-center gap-6">
              {team.map((m, i) => {
                const img = m.photo?.[0]?.src;
                return (
                  <article key={m.id} className="reveal w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]" data-d={i % 3} data-fx="zoom">
                    <Tilt max={6} className="overflow-hidden rounded-[1.6rem] border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.015] transition-colors hover:border-sun/50">
                      <div className="relative aspect-[4/5] overflow-hidden" style={{ background: "radial-gradient(90% 70% at 50% 0%, rgb(124 77 255 / .35), transparent 70%), #0b0f22" }}>
                        {img ? <img src={img} alt={m.name} loading="lazy" className="h-full w-full object-cover object-top" /> : <span className="grid h-full w-full place-items-center font-display text-7xl font-extrabold text-white/30">{(m.name || "?").split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>}
                        <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0b0f22] to-transparent" />
                      </div>
                      <div className="p-6">
                        <h3 className="font-display text-xl font-bold">{m.name}</h3>
                        <p className="mt-1 text-xs font-bold uppercase tracking-wider text-sun">{m.role}</p>
                        {m.bio && <p className="mt-3 text-sm leading-relaxed text-bone/60">{m.bio}</p>}
                      </div>
                    </Tilt>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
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
