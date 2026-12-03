import React from "react";
import { ArrowRight, ChevronDown, Plus } from "lucide-react";
import { href } from "../lib/router.js";
import { useCollection } from "../lib/db.js";
import { useReveal } from "../hooks/useReveal.js";
import PackageCard from "../components/PackageCard.jsx";
import { fmtMoney } from "../config.js";

const FAQ = [
  ["How long does a website take?", "Most Starter and Business sites are ready for review within a couple of weeks once I have your photos and text. Booking systems take a little longer. We agree the timeline on the free call."],
  ["Can I change things myself later?", "Yes. Booking System and custom sites come with an owner dashboard: change prices, photos, services and reviews yourself, from your phone."],
  ["Do I need a domain and hosting?", "I can set up a domain (like yourbusiness.co.za) and hosting for you, or work with what you already have. See the add-ons above."],
  ["How do I pay?", "We agree the price and a deposit on the call, and you pay by EFT. No payment is taken on this website."],
  ["Will it work on phones?", "Every site is built mobile-first and tested on real phones, because most of your customers will find you there."],
];

export default function Services() {
  const { items: packages } = useCollection("packages");
  const { items: addons } = useCollection("addons");
  useReveal([packages.length, addons.length]);

  return (
    <main className="page-in relative pt-[72px]">
      <div className="mesh absolute inset-x-0 top-0 -z-10 h-[620px]" />
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-16 md:px-8 md:pt-24">
        <p className="reveal eyebrow text-sun">Services &amp; pricing</p>
        <h1 className="reveal mt-3 max-w-4xl font-display text-[2.4rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl" data-d="1">
          Pick a package. <span className="grad-text">Get online.</span>
        </h1>
        <p className="reveal mt-6 max-w-2xl text-bone/70 md:text-lg" data-d="2">Choose the number of pages and features you need. Add extras if you want them, then book a free call to get started.</p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 pt-10 md:px-8">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {packages.map((p, i) => <PackageCard key={p.id} pkg={p} delay={i} />)}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02] py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <p className="reveal eyebrow text-sun">Add-ons</p>
          <h2 className="reveal mt-3 font-display text-3xl font-extrabold tracking-tight md:text-5xl">Extras, if you need them.</h2>
          <ul className="mt-10 divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10">
            {addons.map((a, i) => (
              <li key={a.id} className="reveal flex items-center gap-4 bg-white/[0.03] px-5 py-5 md:px-8" data-d={i % 3}>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sun/15 text-sun"><Plus size={18} /></span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg font-bold">{a.name}</p>
                  {a.note && <p className="text-sm text-bone/50">{a.note}</p>}
                </div>
                <p className="font-display text-xl font-extrabold">{a.price ? `+ ${fmtMoney(a.price)}` : "Free"}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-24 md:px-8">
        <h2 className="reveal text-center font-display text-3xl font-extrabold tracking-tight md:text-5xl">Questions, answered.</h2>
        <div className="mt-10 space-y-3">
          {FAQ.map(([q, a]) => (
            <details key={q} className="reveal card group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold marker:content-none">
                {q} <ChevronDown size={20} className="shrink-0 transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-bone/65">{a}</p>
            </details>
          ))}
        </div>
        <div className="reveal mt-12 text-center">
          <a href={href("book")} className="btn-sun !px-8 !py-4 text-base">Choose a package &amp; book <ArrowRight size={18} /></a>
        </div>
      </section>
    </main>
  );
}
