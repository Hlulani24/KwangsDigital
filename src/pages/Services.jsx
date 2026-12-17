import React from "react";
import { ArrowRight, Bell, ChevronDown, Download, Plus, Smartphone, Zap, Wifi } from "lucide-react";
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
        <p className="reveal mt-6 max-w-2xl text-bone/70 md:text-lg" data-d="2">Choose the number of pages and features you need. Add extras if you want them, then request a free quote to get started.</p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 pt-10 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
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
                  {a.desc && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-bone/60">{a.desc}</p>}
                </div>
                <p className="font-display text-xl font-extrabold">{a.price ? `+ ${fmtMoney(a.price)}` : "Free"}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>


      <section className="relative overflow-hidden py-24">
        <div className="orb -right-24 top-10 h-80 w-80 bg-[#8b5cff]/30" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
          <div>
            <p className="reveal eyebrow text-sun">Add-on · R900</p>
            <h2 className="reveal mt-3 font-display text-3xl font-extrabold tracking-tight md:text-5xl" data-d="1">Turn your website into <span className="grad-text">an app.</span></h2>
            <p className="reveal mt-5 text-bone/70 md:text-lg" data-d="2">This is exactly how the Kwangs Digital site works. Your customers (and you) can install it on a phone from the browser. No app store, no extra fees.</p>
            <ol className="mt-8 space-y-5">
              {[
                [Download, "Install in two taps", "Open the site, tap Install (or Add to Home Screen on iPhone). Your logo appears next to the other apps on the phone."],
                [Smartphone, "Opens like a real app", "Full screen, no browser address bar, with your own icon and splash colours."],
                [Bell, "Notifications with a count", "When a new booking, order or message arrives, your phone buzzes and the app icon shows a number, just like WhatsApp."],
                [Zap, "Faster every time", "The app shell is saved on the phone, so it opens quickly even on a weak signal."],
              ].map(([Icon, t, d], i) => (
                <li key={t} className="reveal flex gap-4" data-d={i}>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sun/15 text-sun"><Icon size={20} /></span>
                  <span><b className="block font-display text-lg">{t}</b><span className="text-sm leading-relaxed text-bone/60">{d}</span></span>
                </li>
              ))}
            </ol>
          </div>
          <div className="reveal card p-7 md:p-9" data-d="2">
            <p className="eyebrow text-sun">How it works</p>
            <ol className="mt-6 space-y-6 border-l border-white/15 pl-6">
              {[
                ["We set it up", "We add the app files, your icon and the notification service to your website."],
                ["You install it", "You open your site on your phone and tap Install. It takes about ten seconds."],
                ["You switch on alerts", "In your dashboard you tap “Turn on notifications” once per phone."],
                ["New request? You know instantly", "A message appears on your phone and the number on the icon goes up. Tap it to open the request."],
              ].map(([t, d], i) => (
                <li key={t} className="relative">
                  <b className="absolute -left-[2.2rem] top-0 grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#3d6bff] to-[#8b5cff] text-xs">{i + 1}</b>
                  <p className="font-display font-bold">{t}</p>
                  <p className="text-sm text-bone/60">{d}</p>
                </li>
              ))}
            </ol>
            <p className="mt-7 flex items-start gap-2 rounded-xl bg-white/[0.05] p-4 text-xs text-bone/60"><Wifi size={14} className="mt-0.5 shrink-0 text-sun" /> Works on Android and iPhone (iPhone needs iOS 16.4 or newer and the site added to the Home Screen). Alerts need a dashboard, which is included in Business & Booking. On Starter, add the Product dashboard first.</p>
            <a href={href("book")} className="btn-sun mt-6 w-full">Add the Web App to my package <ArrowRight size={16} /></a>
          </div>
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
