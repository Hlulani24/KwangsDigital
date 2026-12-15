import React, { useState } from "react";
import { Check, Clock, Facebook, Loader2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useReveal } from "../hooks/useReveal.js";
import { submitLead } from "../lib/leads.js";
import { BRAND, EMAIL, LOCATION, PHONE, SOCIALS, waLink } from "../config.js";

export default function Contact() {
  useReveal();
  const [f, setF] = useState({ name: "", phone: "", message: "" });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    const row = { name: f.name.trim(), phone: f.phone.trim(), message: f.message.trim(), status: "new" };
    const res = await submitLead("enquiries", row, "VITE_EMAILJS_CONTACT_TEMPLATE_ID", row);
    setDone(res);
    setBusy(false);
  }

  const cards = [
    [MessageCircle, "WhatsApp", PHONE, waLink(), true],
    [Phone, "Call", PHONE, `tel:${PHONE.replace(/\s/g, "")}`],
    [Mail, "Email", EMAIL, SOCIALS.email],
    [Facebook, "Facebook", "Kwangs Digital", SOCIALS.facebook, true],
  ];

  return (
    <main className="page-in relative pt-[72px]">
      <div className="mesh absolute inset-x-0 top-0 -z-10 h-[560px]" />
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-16 md:px-8 md:pt-24">
        <p className="eyebrow text-sun">Contact</p>
        <h1 className="mt-3 font-display text-[2.4rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl">Let's build <span className="grad-text">something great.</span></h1>
        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-4">
            {cards.map(([Icon, t, v, to, ext]) => (
              <a key={t} href={to} target={ext ? "_blank" : undefined} rel="noreferrer" className="card card-hover reveal flex items-center gap-5 p-6">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#3d6bff]/30 to-[#8b5cff]/30 text-sun"><Icon size={24} /></span>
                <span className="min-w-0"><span className="eyebrow block text-bone/45">{t}</span><span className="mt-1 block break-all font-display text-lg font-bold">{v}</span></span>
              </a>
            ))}
            <div className="card reveal space-y-3 p-6 text-sm text-bone/65">
              <p className="flex items-center gap-3"><MapPin size={16} className="text-sun" /> {LOCATION}</p>
              <p className="flex items-center gap-3"><Clock size={16} className="text-sun" /> I reply to every message within 24 hours</p>
            </div>
          </div>

          <div className="card reveal p-6 md:p-8" data-d="1">
            {done ? (
              <div className="py-10 text-center">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-[#3d6bff] to-[#8b5cff]"><Check size={30} /></span>
                <h2 className="mt-6 font-display text-3xl font-extrabold">Message sent</h2>
                <p className="mx-auto mt-3 max-w-sm text-bone/65">Thanks {f.name.split(" ")[0]}! I'll get back to you within 24 hours. Want a faster reply?</p>
                {done.demo && <p className="mx-auto mt-4 max-w-sm rounded-xl border border-sun/30 bg-sun/10 p-3 text-xs text-sun">Demo mode: stored in this browser only so you can see it in the admin panel.</p>}
                <a href={waLink(`Hi ${BRAND.name}, it's ${f.name}. ${f.message}`)} target="_blank" rel="noreferrer" className="btn-sun mt-6"><MessageCircle size={16} /> Continue on WhatsApp</a>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <h2 className="font-display text-2xl font-extrabold">Send a message</h2>
                <div className="mt-6 space-y-4">
                  <input required value={f.name} onChange={set("name")} placeholder="Your name" autoComplete="name" className="field" />
                  <input required type="tel" value={f.phone} onChange={set("phone")} placeholder="Cell / WhatsApp number" autoComplete="tel" className="field" />
                  <textarea required rows={5} value={f.message} onChange={set("message")} placeholder="Tell me about your business and what you need…" className="field" />
                </div>
                <button disabled={busy} className="btn-sun mt-6 w-full !py-4 disabled:opacity-60">{busy ? <Loader2 size={18} className="animate-spin" /> : <><Send size={16} /> Send message</>}</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
