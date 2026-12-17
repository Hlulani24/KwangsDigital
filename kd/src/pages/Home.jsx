import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, CalendarCheck, CheckCircle2, Code2, Globe, LayoutDashboard, MessageCircle, Palette, Rocket, ShoppingBag, Smartphone, Sparkles, Zap } from "lucide-react";
import { href } from "../lib/router.js";
import { useCollection } from "../lib/db.js";
import { useReveal } from "../hooks/useReveal.js";
import Marquee from "../components/Marquee.jsx";
import ClientMark from "../components/ClientMark.jsx";
import SiteThumb from "../components/SiteThumb.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import Tilt from "../components/Tilt.jsx";
import PackageCard from "../components/PackageCard.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import Counter from "../components/Counter.jsx";
import Stars from "../components/Stars.jsx";
import { BRAND, SKILLS, fmtMoney, waLink } from "../config.js";

const ROTATE = ["paying clients.", "bookings.", "loyal customers."];
const HEADLINE = ["Websites", "that", "turn", "visitors", "into"];

const WHAT = [
  { icon: Globe, t: "Business websites", d: "A sharp, fast site that makes you look as good as you are, on every phone." },
  { icon: CalendarCheck, t: "Booking systems", d: "Clients pick a service, a date and a time. You get the request instantly." },
  { icon: ShoppingBag, t: "Catalogues & stores", d: "Show your products, prices and photos, and take orders on WhatsApp or email." },
  { icon: LayoutDashboard, t: "Owner dashboards", d: "Change prices, photos and bookings yourself. No developer needed." },
];

const STEPS = [
  { icon: MessageCircle, t: "Free call", d: "Tell me about your business and what you need. We pick the right package." },
  { icon: Palette, t: "Design preview", d: "You see how your site will look before the build starts." },
  { icon: Code2, t: "Build & test", d: "Fast, mobile-first build. You review it on your own phone." },
  { icon: Rocket, t: "Launch & training", d: "Your site goes live and I show you how to manage it." },
];

function Hero({ liveCount, minPrice }) {
  const glow = useRef(null);
  const [wi, setWi] = useState(0);
  useEffect(() => { const t = setInterval(() => setWi((i) => (i + 1) % ROTATE.length), 2800); return () => clearInterval(t); }, []);
  useEffect(() => {
    if (!window.matchMedia?.("(hover: hover) and (pointer: fine)").matches) return;
    const on = (e) => glow.current && (glow.current.style.transform = `translate(${e.clientX - 260}px, ${e.clientY - 260}px)`);
    window.addEventListener("mousemove", on);
    return () => window.removeEventListener("mousemove", on);
  }, []);

  return (
    <section className="relative isolate overflow-hidden pt-[72px]">
      <div className="mesh absolute inset-0 -z-10" data-speed="-0.12" />
      <div className="grid-bg absolute inset-0 -z-10" />
      <div ref={glow} className="cursor-glow hidden md:block" style={{ left: 0, top: 0 }} aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl items-center gap-4 px-5 pb-6 pt-10 md:grid-cols-[1.1fr_1fr] md:gap-8 md:px-8 md:pb-0 md:pt-14 lg:min-h-[calc(100vh-72px)]">
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-bone/85 backdrop-blur" style={{ animation: "pop .7s .1s backwards" }}>
            <span className="pulse-dot h-2 w-2 rounded-full bg-teal" /> Taking new projects · Replies within 24 hours
          </p>
          <h1 className="mt-6 font-display text-[2.15rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.6rem]">
            {HEADLINE.map((w, i) => (
              <span key={w} className="word mr-[0.28em]" style={{ animationDelay: `${0.15 + i * 0.09}s` }}>{w}</span>
            ))}
            <span key={wi} className={`${wi ? "word-swap" : "word"} grad-text`} style={wi ? undefined : { animationDelay: "0.75s" }}>{ROTATE[wi]}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-bone/70 md:text-lg" style={{ animation: "wordUp .9s .9s backwards" }}>
            {BRAND.name} designs and builds modern websites and online booking systems for small businesses, with a simple dashboard so <strong className="text-white">you</strong> stay in control.
          </p>
          <div className="mt-8 flex flex-wrap gap-3" style={{ animation: "wordUp .9s 1.05s backwards" }}>
            <a href={href("book")} className="btn-sun !px-7 !py-4 text-base">Request a free quote <ArrowRight size={18} /></a>
            <a href={waLink()} target="_blank" rel="noreferrer" className="btn-ghost !px-7 !py-4 text-base"><MessageCircle size={18} /> Message us on WhatsApp</a>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6" style={{ animation: "wordUp .9s 1.2s backwards" }}>
            {[[<Counter key="a" to={liveCount} suffix="+" />, "Live websites"], [<span key="b">100%</span>, "Mobile-friendly"], [<span key="c">{fmtMoney(minPrice)}</span>, "Packages from"]].map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-2xl font-extrabold text-white md:text-3xl">{v}</dt>
                <dd className="mt-1 text-xs text-bone/55 md:text-sm">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Portrait with floating UI */}
        <div data-speed="0.06"><div className="relative mx-auto mt-2 w-full max-w-[460px] md:mt-0 md:max-w-none" style={{ animation: "pop 1s .3s backwards" }}>
          <div className="blob absolute left-1/2 top-[8%] -z-10 h-[78%] w-[88%] -translate-x-1/2 rounded-full bg-gradient-to-br from-[#3d6bff] via-[#7c4dff] to-[#22d3c5] opacity-70 blur-[70px]" />
          <div className="spin-slow absolute left-1/2 top-[14%] -z-10 aspect-square w-[78%] -translate-x-1/2 rounded-full border border-dashed border-white/25" />
          <div className="spin-slow absolute left-1/2 top-[4%] -z-10 aspect-square w-[96%] -translate-x-1/2 rounded-full border border-white/10" style={{ animationDirection: "reverse", animationDuration: "60s" }} />
          <div className="hero-logo-wrap" aria-hidden="true">
            <span className="hero-ring r1" /><span className="hero-ring r2" /><span className="hero-ring r3" />
            <span className="hero-core" />
            <img src="/images/kd-mark.png" alt="" className="hero-logo" width="300" height="250" fetchpriority="high" />
          </div>
          <div className="glass floaty absolute left-0 top-[16%] flex items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl md:-left-4">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal/20 text-teal"><CheckCircle2 size={18} /></span>
            <span className="text-xs leading-tight"><b className="block text-sm text-white">New booking</b><span className="text-bone/60">Business site · Tue 10:00</span></span>
          </div>
          <div className="glass floaty2 absolute right-0 top-[42%] rounded-2xl px-4 py-3 shadow-2xl md:-right-2">
            <p className="font-display text-2xl font-extrabold leading-none text-white"><Counter to={liveCount} suffix="+" /></p>
            <p className="mt-1 text-[0.7rem] text-bone/60">websites live</p>
          </div>
          <div className="glass floaty absolute bottom-[12%] left-[4%] flex items-center gap-2 rounded-full px-4 py-2.5 shadow-2xl" style={{ animationDelay: "-2s" }}>
            <Zap size={15} className="text-amber" /> <span className="text-xs font-semibold">Fast. Mobile-first.</span>
          </div>
        </div></div>
      </div>
    </section>
  );
}

export default function Home() {
  const { items: clients } = useCollection("clients");
  const { items: packages } = useCollection("packages");
  const { items: reviews } = useCollection("reviews");
  useReveal([clients.length, packages.length, reviews.length]);

  const live = Math.max(clients.length, 1);
  const prices = packages.map((p) => Number(p.price)).filter((n) => n > 0);
  const minPrice = prices.length ? Math.min(...prices) : 1500;
  const featured = (clients.filter((c) => c.featured).length ? clients.filter((c) => c.featured) : clients).slice(0, 6);

  return (
    <main className="page-in relative">
      <Hero liveCount={live} minPrice={minPrice} />

      {/* Clients marquee */}
      <section className="relative border-y border-white/10 bg-white/[0.02] py-8">
        <p className="eyebrow mb-6 text-center text-bone/40">Trusted by growing businesses</p>
        <Marquee>
          {clients.map((c) => (
            <a key={c.id} href={c.url || href("work")} target={c.url ? "_blank" : undefined} rel="noreferrer" className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] py-2.5 pl-2.5 pr-6 transition hover:border-sun/60">
              <ClientMark client={c} size={40} rounded="rounded-xl" />
              <span className="whitespace-nowrap font-display text-sm font-bold">{c.name}</span>
            </a>
          ))}
        </Marquee>
      </section>

      {/* What we build */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionTitle eyebrow="What I build" sub="Everything a small business needs to look professional online and get bookings while you work.">
          One place for your <span className="grad-text">whole online presence.</span>
        </SectionTitle>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHAT.map(({ icon: Icon, t, d }, i) => (
            <div key={t} className="reveal" data-d={i} data-fx={i % 2 ? "blur" : "zoom"}><Tilt max={8} className="card group h-full p-7 transition-colors hover:border-sun/60">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#3d6bff]/30 to-[#8b5cff]/30 text-sun transition group-hover:scale-110 group-hover:rotate-3"><Icon size={26} /></span>
              <h3 className="mt-6 font-display text-xl font-bold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-bone/60">{d}</p>
            </Tilt></div>
          ))}
        </div>
      </section>

      {/* Showcase in motion */}
      {!!clients.length && (
        <section className="relative overflow-hidden border-y border-white/10 py-20 md:py-28" aria-label="Websites in motion">
          <div className="orb -left-20 top-10 h-72 w-72 bg-[#3d6bff]/40" /><div className="orb -right-20 bottom-0 h-72 w-72 bg-[#8b5cff]/40" style={{ animationDelay: "-4s" }} />
          <div className="relative mx-auto max-w-7xl px-5 md:px-8">
            <SectionTitle eyebrow="Websites in motion" center sub="A look at what's live right now. Every one of these started with a free call.">
              Built to <span className="grad-text">stand out.</span>
            </SectionTitle>
          </div>
          <div className="relative mt-14 -rotate-2 space-y-6">
            {[false, true].map((rev) => (
              <Marquee key={String(rev)} reverse={rev} slow>
                {[...clients].sort(() => 0).map((c) => (
                  <a key={c.id} href={c.url || href("work")} target={c.url ? "_blank" : undefined} rel="noreferrer" className="group block w-[270px] shrink-0 md:w-[340px]">
                    <SiteThumb client={rev ? { ...c, shot: c.shot } : c} />
                  </a>
                ))}
              </Marquee>
            ))}
          </div>
        </section>
      )}

      {/* Pricing */}
      <section className="relative overflow-hidden border-y border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent py-24 md:py-32">
        <div className="orb left-1/4 top-0 h-80 w-80 bg-[#3d6bff]/25" /><div className="orb right-1/4 bottom-0 h-80 w-80 bg-[#22d3c5]/15" style={{ animationDelay: "-5s" }} />
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionTitle eyebrow="Pricing" center sub="Clear prices. Pick a package, add what you need, and request a free quote. No hidden costs.">
            Simple packages, <span className="grad-text">honest prices.</span>
          </SectionTitle>
          <div className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-3 xl:items-stretch">
            {packages.map((p, i) => <PackageCard key={p.id} pkg={p} delay={i} />)}
          </div>
          <p className="reveal mt-8 text-center text-sm text-bone/50">Need extra pages, a logo or hosting set-up? <a href={href("services")} className="font-semibold text-sun hover:underline">See add-ons</a></p>
        </div>
      </section>

      {/* Work */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle eyebrow="Selected work" sub="Real websites, live today, built for real businesses.">
            Proof that it <span className="grad-text">works.</span>
          </SectionTitle>
          <a href={href("work")} className="btn-ghost reveal">All {clients.length} projects <ArrowUpRight size={16} /></a>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((c, i) => <ProjectCard key={c.id} client={c} delay={i % 3} />)}
        </div>
      </section>

      {/* Process */}
      <section className="relative overflow-hidden border-y border-white/10 bg-white/[0.02] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionTitle eyebrow="How it works" sub="From first chat to live website, with you in the loop at every step.">
            Four steps. <span className="grad-text">Zero stress.</span>
          </SectionTitle>
          <ol className="relative mt-16 grid gap-6 md:grid-cols-4">
            <span className="draw absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-[#3d6bff] via-[#8b5cff] to-[#22d3c5] md:block" aria-hidden="true" />
            {STEPS.map(({ icon: Icon, t, d }, i) => (
              <li key={t} className="reveal relative" data-d={i} data-fx="blur">
                <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-ink ring-1 ring-sun/50"><Icon size={26} className="text-sun" /><b className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-[#3d6bff] to-[#8b5cff] text-xs">{i + 1}</b></span>
                <h3 className="mt-5 font-display text-xl font-bold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-bone/60">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Stack + stats */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle eyebrow="Built properly" sub="Modern tools used by the best teams, so your site is fast, secure and easy to grow.">
              Real technology. <span className="grad-text">Plain-English service.</span>
            </SectionTitle>
            <div className="reveal mt-8 flex flex-wrap gap-2">
              {SKILLS.map((s) => <span key={s} className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-medium text-bone/80 transition hover:border-sun hover:text-white">{s}</span>)}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              [<Counter key="1" to={live} suffix="+" />, "Websites live", Globe],
              [<span key="2">100%</span>, "Mobile-first", Smartphone],
              [<span key="3">24h</span>, "Reply time", MessageCircle],
              [<span key="4">1:1</span>, "Direct with the builder", Sparkles],
            ].map(([v, l, Icon], i) => (
              <div key={l} className="reveal" data-d={i} data-fx="zoom"><Tilt max={9} className="card p-6">
                <Icon size={20} className="text-sun" />
                <p className="mt-4 font-display text-4xl font-extrabold">{v}</p>
                <p className="mt-1 text-sm text-bone/55">{l}</p>
              </Tilt></div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {!!reviews.length && (
        <section className="border-y border-white/10 bg-white/[0.02] py-24 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionTitle eyebrow="Kind words" center>What clients <span className="grad-text">say.</span></SectionTitle>
            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((r, i) => (
                <figure key={r.id} className="card reveal p-7" data-d={i} data-fx={i % 2 ? "right" : "left"}>
                  <Stars n={r.rating || 5} />
                  <blockquote className="mt-5 text-bone/85">“{r.text}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#3d6bff] to-[#8b5cff] font-display font-extrabold">{(r.author || "?")[0]}</span>
                    <span className="text-sm"><b className="block text-white">{r.author}</b><span className="text-bone/55">{r.role}</span></span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="reveal relative overflow-hidden rounded-[2rem] border border-white/15 p-8 text-center md:p-16" style={{ background: "radial-gradient(90% 120% at 0% 0%, rgba(61,107,255,.5), transparent 60%), radial-gradient(80% 100% at 100% 100%, rgba(139,92,255,.5), transparent 60%), #0b0f22" }}>
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">Ready to get your business <span className="grad-text">online?</span></h2>
          <p className="mx-auto mt-5 max-w-xl text-bone/70 md:text-lg">Request a free quote, or just send us a message on WhatsApp. Either way you walk away with a clear plan and a clear price.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={href("book")} className="btn-sun !px-8 !py-4 text-base">Request a free quote <ArrowRight size={18} /></a>
            <a href={waLink()} target="_blank" rel="noreferrer" className="btn-ghost !px-8 !py-4 text-base"><MessageCircle size={18} /> WhatsApp me</a>
          </div>
        </div>
      </section>
    </main>
  );
}
