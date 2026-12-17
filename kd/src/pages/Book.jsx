import React, { useEffect, useMemo, useState } from "react";
import { Briefcase, CalendarDays, Check, Clock, Loader2, MessageCircle, Minus, Package, Plus, User } from "lucide-react";
import { href } from "../lib/router.js";
import { useCollection, useBookedSlots, slotTaken } from "../lib/db.js";
import { submitLead } from "../lib/leads.js";
import { fmtDate, todayISO } from "../lib/dates.js";
import { useReveal } from "../hooks/useReveal.js";
import Calendar from "../components/Calendar.jsx";
import { BRAND, PROJECT_TYPES, SLOTS, fmtMoney, waLink } from "../config.js";

function Step({ n, icon: Icon, title, hint, children }) {
  return (
    <section className="reveal">
      <h2 className="flex items-center gap-3 font-display text-2xl font-extrabold tracking-tight md:text-3xl">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#3d6bff] to-[#8b5cff] text-sm text-white">{n}</span>
        {title}
      </h2>
      {hint && <p className="mt-2 pl-[3.25rem] text-sm text-bone/55">{hint}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function Book({ params }) {
  const { items: packages } = useCollection("packages");
  const { items: addons } = useCollection("addons");
  const { slots, reload } = useBookedSlots();
  useReveal([packages.length, addons.length]);

  const [pkgId, setPkgId] = useState("");
  const [qty, setQty] = useState({});
  const [f, setF] = useState({ project_type: PROJECT_TYPES[0], business: "", idea: "", reference: "", name: "", phone: "", email: "" });
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));

  useEffect(() => {
    if (!pkgId && packages.length) setPkgId(packages.find((p) => p.id === params.package)?.id || packages.find((p) => p.popular)?.id || packages[0].id);
  }, [packages]); // eslint-disable-line react-hooks/exhaustive-deps

  const pkg = packages.find((p) => p.id === pkgId);
  const chosenAddons = addons.filter((a) => qty[a.id] > 0).map((a) => ({ name: a.name, price: Number(a.price) || 0, qty: qty[a.id], note: a.note || "" }));
  const quoted = !pkg || pkg.price == null || pkg.price === "";
  const estimate = quoted ? null : Number(pkg.price) + chosenAddons.reduce((s, a) => s + a.price * a.qty, 0);

  const free = (iso, t) => {
    if (iso === todayISO()) {
      const [h, m] = t.split(":").map(Number);
      const now = new Date();
      if (h * 60 + m < now.getHours() * 60 + now.getMinutes() + 60) return false;
    }
    return !slotTaken(slots, iso, t);
  };
  const dayFull = (iso) => !SLOTS.some((t) => free(iso, t));
  const times = useMemo(() => (date ? SLOTS.map((t) => [t, free(date, t)]) : []), [date, slots]); // eslint-disable-line react-hooks/exhaustive-deps

  const ready = pkg && date && time && f.name.trim() && f.phone.trim().length >= 7;
  const toggle = (a) => setQty((q) => ({ ...q, [a.id]: q[a.id] > 0 ? 0 : 1 }));
  const step = (a, d) => setQty((q) => ({ ...q, [a.id]: Math.max(0, Math.min(20, (q[a.id] || 0) + d)) }));

  const prettyDate = (d) => fmtDate(d, { weekday: "long", day: "numeric", month: "long" });
  const addonText = chosenAddons.map((a) => `${a.name}${a.qty > 1 ? ` x${a.qty}` : ""}`).join(", ");
  const summary = () =>
    `Hi ${BRAND.name}, I'd like to request a quote:\n• Package: ${pkg?.name}${quoted ? " (quote)" : ` (${fmtMoney(pkg.price)})`}` +
    (addonText ? `\n• Add-ons: ${addonText}` : "") +
    (estimate != null ? `\n• Estimate: ${fmtMoney(estimate)}` : "") +
    `\n• Business: ${f.business || "—"} (${f.project_type})\n• ${prettyDate(date)} at ${time}` +
    (f.idea ? `\n• Notes: ${f.idea}` : "") +
    `\n\nName: ${f.name}\nPhone: ${f.phone}`;

  async function onSubmit(e) {
    e.preventDefault();
    if (!ready) return;
    setBusy(true);
    const row = {
      name: f.name.trim(), phone: f.phone.trim(), email: f.email.trim(), business: f.business.trim(),
      project_type: f.project_type, package: pkg.name, package_price: quoted ? null : Number(pkg.price),
      addons: chosenAddons, estimate, idea: f.idea.trim(), reference: f.reference.trim(),
      booking_date: date, booking_time: time, status: "new",
    };
    const res = await submitLead("bookings", row, "VITE_EMAILJS_BOOKING_TEMPLATE_ID", {
      ...row, addons: addonText || "None", estimate: estimate != null ? fmtMoney(estimate) : "Quote needed",
      date: prettyDate(date), time,
    });
    await reload();
    if (res.conflict) setTime("");
    setResult(res);
    setBusy(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (result && !result.conflict) {
    const ok = result.saved || result.demo;
    return (
      <main className="page-in relative pt-[72px]">
        <div className="mesh absolute inset-x-0 top-0 -z-10 h-[600px]" />
        <section className="mx-auto max-w-2xl px-5 pb-24 pt-16 md:pt-24">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-[#3d6bff] to-[#22d3c5]" style={{ animation: "pop .6s backwards" }}><Check size={38} /></span>
          <h1 className="mt-7 font-display text-5xl font-extrabold leading-none tracking-tight md:text-6xl">{ok ? <>Quote <span className="grad-text">requested.</span></> : "One more step"}</h1>
          <p className="mt-5 text-bone/70 md:text-lg">
            {ok ? "Thanks! I'll WhatsApp you to confirm your free call and send your quote. Nothing is paid on this site." : "We couldn't save that online. Tap the button below and your request goes straight to me on WhatsApp."}
          </p>
          {result.demo && <p className="mt-4 rounded-xl border border-sun/30 bg-sun/10 p-3 text-xs text-sun">Demo mode: this booking is stored in this browser only so you can see it in the admin panel.</p>}
          <div className="card mt-8 space-y-3 p-6 text-sm">
            <p className="flex justify-between gap-4"><span className="text-bone/50">Call</span><strong>{prettyDate(date)} · {time}</strong></p>
            <p className="flex justify-between gap-4"><span className="text-bone/50">Package</span><strong>{pkg.name}</strong></p>
            {addonText && <p className="flex justify-between gap-4"><span className="text-bone/50">Add-ons</span><strong className="text-right">{addonText}</strong></p>}
            <p className="flex justify-between gap-4 border-t border-white/10 pt-3"><span className="text-bone/50">Estimate</span><strong className="font-display text-xl">{estimate != null ? fmtMoney(estimate) : "Quote after call"}</strong></p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={waLink(summary())} target="_blank" rel="noreferrer" className="btn-sun"><MessageCircle size={17} /> Send on WhatsApp</a>
            <a href={href()} className="btn-ghost">Back home</a>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page-in relative pt-[72px]">
      <div className="mesh absolute inset-x-0 top-0 -z-10 h-[560px]" />
      <section className="mx-auto max-w-7xl px-5 pb-32 pt-14 md:px-8 md:pt-20 lg:pb-24">
        <p className="eyebrow text-sun">Request a free quote</p>
        <h1 className="mt-3 font-display text-[2.4rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl">Let's plan <span className="grad-text">your website.</span></h1>
        <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-bone/70 md:text-lg">Pick a time below, or skip the form and
          <a href={waLink()} target="_blank" rel="noreferrer" className="btn-ghost !px-5 !py-2.5 text-sm"><MessageCircle size={16} /> message us on WhatsApp</a></p>
        {result?.conflict && <p role="alert" className="mt-6 rounded-xl border border-ruby/40 bg-ruby/10 p-4 text-sm font-semibold text-ruby">Sorry, someone just took that time. Please pick another slot below.</p>}

        <form onSubmit={onSubmit} className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div className="space-y-14">
            <Step n={1} icon={Package} title="Choose your package" hint="Prices start from the number shown. We'll confirm the final price on the call.">
              <div className="grid gap-3 sm:grid-cols-2">
                {packages.map((p) => (
                  <button type="button" key={p.id} onClick={() => setPkgId(p.id)} aria-pressed={pkgId === p.id}
                    className={`relative rounded-2xl border p-5 text-left transition ${pkgId === p.id ? "border-sun bg-sun/10 shadow-[0_0_0_1px_rgb(var(--sun))]" : "border-white/15 bg-white/[0.03] hover:border-white/40"}`}>
                    {p.popular && <span className="absolute right-4 top-4 rounded-full bg-sun/20 px-2 py-0.5 text-[0.6rem] font-extrabold uppercase tracking-widest text-sun">Popular</span>}
                    <span className="block font-display text-sm font-bold uppercase tracking-[0.18em] text-sun">{p.name}</span>
                    <span className="mt-2 block font-display text-3xl font-extrabold">{p.price != null && p.price !== "" ? fmtMoney(p.price) : "Custom"}</span>
                    <span className="mt-1 block text-sm text-bone/55">{p.pageLabel}</span>
                    {pkgId === p.id && <span className="absolute bottom-4 right-4 grid h-6 w-6 place-items-center rounded-full bg-sun"><Check size={14} /></span>}
                  </button>
                ))}
              </div>
            </Step>

            {!!addons.length && (
              <Step n={2} icon={Plus} title="Add extras" hint="Optional. Tap to add, you can change your mind on the call.">
                <div className="grid gap-3 sm:grid-cols-2">
                  {addons.map((a) => {
                    const n = qty[a.id] || 0;
                    return (
                      <div key={a.id} className={`flex items-center gap-3 rounded-2xl border p-4 transition ${n ? "border-sun bg-sun/10" : "border-white/15 bg-white/[0.03]"}`}>
                        <button type="button" onClick={() => !a.multi && toggle(a)} className="min-w-0 flex-1 text-left" aria-pressed={n > 0}>
                          <span className="block font-semibold">{a.name}</span>
                          <span className="block text-xs text-bone/50">+ {fmtMoney(a.price)} {a.note}</span>
                        </button>
                        {a.multi ? (
                          <span className="flex items-center gap-2">
                            <button type="button" onClick={() => step(a, -1)} aria-label={`Fewer ${a.name}`} className="grid h-8 w-8 place-items-center rounded-full border border-white/20 hover:border-sun"><Minus size={14} /></button>
                            <b className="w-5 text-center">{n}</b>
                            <button type="button" onClick={() => step(a, 1)} aria-label={`More ${a.name}`} className="grid h-8 w-8 place-items-center rounded-full border border-white/20 hover:border-sun"><Plus size={14} /></button>
                          </span>
                        ) : (
                          <button type="button" onClick={() => toggle(a)} aria-label={`${n ? "Remove" : "Add"} ${a.name}`} className={`grid h-8 w-8 place-items-center rounded-full ${n ? "bg-sun" : "border border-white/20"}`}>{n ? <Check size={15} /> : <Plus size={15} />}</button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </Step>
            )}

            <Step n={3} icon={Briefcase} title="About your business">
              <div className="grid gap-3 sm:grid-cols-2">
                <input value={f.business} onChange={set("business")} placeholder="Business name" className="field" />
                <select value={f.project_type} onChange={set("project_type")} className="field [&>option]:text-black" aria-label="Type of project">
                  {PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <textarea value={f.idea} onChange={set("idea")} rows={4} placeholder="What do you need? Services you offer, how customers should contact or book, colours you like…" className="field mt-3" />
              <input value={f.reference} onChange={set("reference")} placeholder="Website you like or your current website (optional)" className="field mt-3" />
            </Step>

            <Step n={4} icon={CalendarDays} title="Pick a time for a quick call" hint="A short call to talk through your project. Sundays are closed.">
              <div className="grid gap-5 md:grid-cols-[1.1fr_1fr]">
                <Calendar value={date} onChange={(d) => { setDate(d); setTime(""); }} isFull={dayFull} />
                <div>
                  <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-bone/60"><Clock size={15} /> {date ? prettyDate(date) : "Choose a date first"}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {times.map(([t, ok]) => <button type="button" key={t} disabled={!ok} className="chip justify-center" aria-pressed={time === t} onClick={() => setTime(t)}>{t}</button>)}
                  </div>
                  {date && !times.some(([, ok]) => ok) && <p className="mt-3 text-sm text-ruby">Fully booked. Try another day.</p>}
                  <p className="mt-4 text-xs leading-relaxed text-bone/45">South African time (SAST). I'll WhatsApp you to confirm.</p>
                </div>
              </div>
            </Step>

            <Step n={5} icon={User} title="Your details">
              <div className="grid gap-3 sm:grid-cols-2">
                <input required value={f.name} onChange={set("name")} placeholder="Full name" autoComplete="name" className="field" />
                <input required type="tel" value={f.phone} onChange={set("phone")} placeholder="Cell / WhatsApp number" autoComplete="tel" className="field" />
                <input type="email" value={f.email} onChange={set("email")} placeholder="Email (optional)" autoComplete="email" className="field sm:col-span-2" />
              </div>
            </Step>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card glow-border overflow-hidden bg-[#0b0f22]">
              <div className="bg-gradient-to-br from-[#3d6bff]/30 to-[#8b5cff]/20 p-6">
                <p className="eyebrow text-bone/60">Your estimate</p>
                <p className="mt-2 font-display text-5xl font-extrabold tracking-tight">{estimate != null ? fmtMoney(estimate) : "Custom"}</p>
                <p className="mt-1 text-sm text-bone/60">{estimate != null ? "Final price confirmed on the call" : "Quoted after your free call"}</p>
              </div>
              <dl className="space-y-3 p-6 text-sm">
                <div className="flex justify-between gap-4"><dt className="text-bone/50">Package</dt><dd className="text-right font-semibold">{pkg ? `${pkg.name}${quoted ? "" : ` · ${fmtMoney(pkg.price)}`}` : "—"}</dd></div>
                {chosenAddons.map((a) => <div key={a.name} className="flex justify-between gap-4"><dt className="text-bone/50">{a.name}{a.qty > 1 ? ` ×${a.qty}` : ""}</dt><dd className="font-semibold">+ {fmtMoney(a.price * a.qty)}</dd></div>)}
                <div className="flex justify-between gap-4 border-t border-white/10 pt-3"><dt className="text-bone/50">Date</dt><dd className="font-semibold">{date ? fmtDate(date, { weekday: "short", day: "numeric", month: "short" }) : "—"}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-bone/50">Time</dt><dd className="font-semibold">{time || "—"}</dd></div>
              </dl>
              <div className="p-6 pt-0">
                <button disabled={!ready || busy} className="btn-sun w-full !py-4 text-base disabled:cursor-not-allowed disabled:opacity-45">
                  {busy ? <Loader2 size={18} className="animate-spin" /> : <CalendarDays size={18} />} Request my free quote
                </button>
                {!ready && <p className="mt-3 text-center text-xs text-bone/45">Choose a date &amp; time and add your name and number.</p>}
                <p className="mt-3 text-center text-xs leading-relaxed text-bone/45">No payment is taken on this site.</p>
              </div>
            </div>
          </aside>
        </form>
      </section>
    </main>
  );
}
