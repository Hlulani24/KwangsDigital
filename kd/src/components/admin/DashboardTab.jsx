import React from "react";
import { ArrowRight, CalendarCheck, Inbox, PackagePlus, TrendingUp, Users, Wallet } from "lucide-react";
import { useCollection, useLeads } from "../../lib/db.js";
import { relDay, todayISO } from "../../lib/dates.js";
import { fmtMoney } from "../../config.js";

export default function DashboardTab({ go }) {
  const { leads: bookings } = useLeads("bookings");
  const { leads: enquiries } = useLeads("enquiries");
  const { items: clients } = useCollection("clients", { admin: true });
  const { items: packages } = useCollection("packages", { admin: true });
  const today = todayISO();

  const active = bookings.filter((b) => ["new", "confirmed"].includes(b.status));
  const upcoming = active.filter((b) => b.booking_date >= today).sort((a, b) => `${a.booking_date} ${a.booking_time}`.localeCompare(`${b.booking_date} ${b.booking_time}`));
  const pipeline = active.reduce((s, b) => s + (Number(b.amount ?? b.estimate) || 0), 0);
  const won = bookings.filter((b) => b.status === "completed").reduce((s, b) => s + (Number(b.amount ?? b.estimate) || 0), 0);
  const newReq = bookings.filter((b) => b.status === "new").length;

  const stats = [
    [Inbox, "New requests", newReq, "bookings"],
    [CalendarCheck, "Upcoming calls", upcoming.length, "bookings"],
    [TrendingUp, "Pipeline value", fmtMoney(pipeline), "bookings"],
    [Wallet, "Completed work", fmtMoney(won), "bookings"],
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([Icon, l, v, tab]) => (
          <button key={l} onClick={() => go(tab)} className="card card-hover p-5 text-left">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-sun/15 text-sun"><Icon size={19} /></span>
            <p className="mt-4 font-display text-3xl font-extrabold">{v}</p>
            <p className="mt-1 text-sm text-bone/55">{l}</p>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="card p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold">Next calls</h2>
            <button onClick={() => go("bookings")} className="flex items-center gap-1 text-xs font-bold text-sun">All bookings <ArrowRight size={13} /></button>
          </div>
          {!upcoming.length ? <p className="mt-6 text-sm text-bone/50">No upcoming calls yet. New requests will appear here.</p> : (
            <ul className="mt-5 divide-y divide-white/10">
              {upcoming.slice(0, 5).map((b) => (
                <li key={b.id} className="flex items-center gap-4 py-3.5">
                  <span className="grid w-16 shrink-0 place-items-center rounded-xl bg-white/[0.06] py-2 text-center"><b className="font-display text-sm">{relDay(b.booking_date)}</b><span className="text-xs text-bone/50">{b.booking_time}</span></span>
                  <span className="min-w-0 flex-1"><b className="block truncate">{b.name}</b><span className="block truncate text-xs text-bone/55">{b.business || b.project_type} · {b.package}</span></span>
                  <span className={`rounded-md px-2 py-1 text-[0.6rem] font-extrabold uppercase tracking-widest ${b.status === "new" ? "bg-amber/20 text-amber" : "bg-sun text-white"}`}>{b.status === "new" ? "New" : "Confirmed"}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="space-y-4">
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Your site</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between"><dt className="text-bone/55">Clients shown</dt><dd className="font-bold">{clients.filter((c) => c.visible).length}</dd></div>
              <div className="flex justify-between"><dt className="text-bone/55">Packages</dt><dd className="font-bold">{packages.filter((p) => p.visible).length}</dd></div>
              <div className="flex justify-between"><dt className="text-bone/55">Unread messages</dt><dd className="font-bold">{enquiries.filter((e) => e.status === "new").length}</dd></div>
            </dl>
          </div>
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">Quick actions</h2>
            <div className="mt-4 grid gap-2">
              <button onClick={() => go("clients")} className="btn-ghost !justify-start !rounded-xl !py-3 text-xs"><Users size={15} /> Add a client or project</button>
              <button onClick={() => go("packages")} className="btn-ghost !justify-start !rounded-xl !py-3 text-xs"><PackagePlus size={15} /> Edit packages &amp; prices</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
