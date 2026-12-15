import React, { useState } from "react";
import { CalendarX2, Download, MessageCircle, Phone, Trash2, Check } from "lucide-react";
import { useLeads, updateLead, deleteLead } from "../../lib/db.js";
import { fmtDate, relDay, todayISO } from "../../lib/dates.js";
import { MESSAGES, STATUS_LABEL, STATUS_STYLE, waTo } from "../../lib/booking-ui.js";
import { fmtMoney } from "../../config.js";

const FILTERS = [["upcoming", "Upcoming"], ["new", "New"], ["confirmed", "Confirmed"], ["completed", "Completed"], ["cancelled", "Cancelled"], ["all", "All"]];

export function exportBookingsCsv(rows) {
  const cols = ["booking_date", "booking_time", "status", "name", "phone", "email", "business", "project_type", "package", "package_price", "estimate", "amount", "deposit_paid", "idea", "reference", "created_at"];
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [cols.join(","), ...rows.map((l) => cols.map((c) => esc(l[c])).join(","))].join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `chuks-bookings-${todayISO()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function BookingsTab({ notify }) {
  const { leads, loading, error } = useLeads("bookings");
  const [filter, setFilter] = useState("upcoming");
  const today = todayISO();

  const sorted = [...leads].sort((a, b) => `${a.booking_date} ${a.booking_time}`.localeCompare(`${b.booking_date} ${b.booking_time}`));
  const rows = sorted.filter((b) => (filter === "all" ? true : filter === "upcoming" ? ["new", "confirmed"].includes(b.status) && b.booking_date >= today : b.status === filter));
  if (filter !== "upcoming") rows.reverse();

  const patch = async (b, p, msg) => {
    const r = await updateLead("bookings", b.id, p);
    r.error ? notify(r.error, "error") : msg && notify(msg);
  };
  async function remove(b) {
    if (!window.confirm(`Delete the booking for ${b.name}?`)) return;
    const r = await deleteLead("bookings", b.id);
    r.error ? notify(r.error, "error") : notify("Deleted.");
  }

  if (loading) return <p className="mt-10 text-center text-sm text-bone/50">Loading…</p>;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2 overflow-x-auto no-scrollbar" role="group" aria-label="Filter bookings">
          {FILTERS.map(([k, l]) => (
            <button key={k} className="chip !rounded-full !px-3.5 !py-2 text-xs" aria-pressed={filter === k} onClick={() => setFilter(k)}>
              {l}{k === "new" && leads.filter((b) => b.status === "new").length ? ` (${leads.filter((b) => b.status === "new").length})` : ""}
            </button>
          ))}
        </div>
        {!!leads.length && <button onClick={() => exportBookingsCsv(sorted)} className="btn-ghost !px-4 !py-2 text-xs"><Download size={14} /> Export CSV</button>}
      </div>
      {error && <p className="mt-4 rounded-xl bg-ruby/15 p-3 text-sm font-semibold text-ruby">Couldn't load: {error}</p>}

      {!rows.length ? (
        <div className="mt-8 rounded-2xl border border-dashed border-white/20 p-12 text-center">
          <CalendarX2 size={30} className="mx-auto text-bone/40" />
          <p className="mt-4 font-display text-2xl font-bold">No bookings here</p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-bone/55">New requests from the Book page appear here. Try making one on the website to see it arrive.</p>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {rows.map((b) => (
            <li key={b.id} className="rounded-2xl border border-white/10 bg-white/[0.03]">
              <details open={b.status === "new"}>
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-1 p-4 marker:content-none">
                  <span className={`rounded-md px-2.5 py-1 text-[0.62rem] font-extrabold uppercase tracking-widest ${STATUS_STYLE[b.status]}`}>{STATUS_LABEL[b.status]}</span>
                  <span className="font-display text-lg font-bold">{b.name}</span>
                  <span className="text-sm text-bone/60">{b.business ? `${b.business} · ` : ""}{b.package}</span>
                  <span className="ml-auto text-sm font-semibold text-sun">{relDay(b.booking_date)} · {b.booking_time}</span>
                </summary>
                <div className="border-t border-white/10 p-4">
                  <dl className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
                    {[
                      ["Phone", b.phone], ["Email", b.email], ["Business", b.business], ["Project type", b.project_type],
                      ["Package", b.package ? `${b.package}${b.package_price ? ` (${fmtMoney(b.package_price)})` : ""}` : ""],
                      ["Add-ons", (b.addons || []).map((a) => `${a.name}${a.qty > 1 ? ` ×${a.qty}` : ""} (+${fmtMoney(a.price * a.qty)})`).join(", ")],
                      ["Client's estimate", b.estimate != null ? fmtMoney(b.estimate) : "Quote needed"],
                      ["Call", fmtDate(b.booking_date, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + ` · ${b.booking_time}`],
                      ["Reference site", b.reference], ["Project notes", b.idea],
                    ].filter(([, v]) => v).map(([k, v]) => (
                      <div key={k} className={k === "Project notes" || k === "Add-ons" ? "sm:col-span-2" : ""}>
                        <dt className="text-[0.65rem] font-bold uppercase tracking-widest text-bone/40">{k}</dt>
                        <dd className="mt-1 whitespace-pre-wrap break-words">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <label>
                      <span className="text-[0.65rem] font-bold uppercase tracking-widest text-bone/40">Status</span>
                      <select value={b.status} onChange={(e) => patch(b, { status: e.target.value }, "Status updated.")} className="field mt-1 !py-2.5 [&>option]:text-black">
                        {Object.entries(STATUS_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
                      </select>
                    </label>
                    <label>
                      <span className="text-[0.65rem] font-bold uppercase tracking-widest text-bone/40">Agreed price (R)</span>
                      <input type="number" min="0" defaultValue={b.amount ?? ""} key={b.id + String(b.amount)} placeholder="e.g. 2500" onBlur={(e) => {
                        const v = e.target.value === "" ? null : Number(e.target.value);
                        if (v !== (b.amount ?? null)) patch(b, { amount: v }, "Price saved.");
                      }} className="field mt-1 !py-2.5" />
                    </label>
                    <div>
                      <span className="text-[0.65rem] font-bold uppercase tracking-widest text-bone/40">Deposit</span>
                      <button onClick={() => patch(b, { deposit_paid: !b.deposit_paid }, b.deposit_paid ? "Marked unpaid." : "Deposit marked paid.")} aria-pressed={!!b.deposit_paid}
                        className={`mt-1 flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold ${b.deposit_paid ? "border-transparent bg-mint/90 text-ink" : "border-white/20 text-bone/70 hover:border-sun hover:text-white"}`}>
                        {b.deposit_paid ? <><Check size={15} /> Paid</> : "Not paid yet"}
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {b.status === "new" && <a href={waTo(b.phone, MESSAGES.confirm(b))} target="_blank" rel="noreferrer" onClick={() => patch(b, { status: "confirmed" })} className="btn-sun !px-4 !py-2 text-xs"><MessageCircle size={14} /> Confirm on WhatsApp</a>}
                    {b.status === "confirmed" && <a href={waTo(b.phone, MESSAGES.reminder(b))} target="_blank" rel="noreferrer" className="btn-sun !px-4 !py-2 text-xs"><MessageCircle size={14} /> Send reminder</a>}
                    {["confirmed", "completed"].includes(b.status) && <a href={waTo(b.phone, MESSAGES.followup(b))} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2 text-xs"><MessageCircle size={14} /> Send quote follow-up</a>}
                    <a href={`tel:${b.phone}`} className="btn-ghost !px-4 !py-2 text-xs"><Phone size={14} /> Call</a>
                    <button onClick={() => remove(b)} aria-label="Delete booking" className="ml-auto grid h-9 w-9 place-items-center rounded-full text-ruby hover:bg-ruby/15"><Trash2 size={16} /></button>
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
