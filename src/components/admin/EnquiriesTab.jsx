import React from "react";
import { Inbox, MessageCircle, Phone, Trash2 } from "lucide-react";
import { useLeads, updateLead, deleteLead } from "../../lib/db.js";
import { waTo } from "../../lib/booking-ui.js";
import { BRAND } from "../../config.js";

const STATUSES = [["new", "New"], ["contacted", "Contacted"], ["done", "Done"]];

export default function EnquiriesTab({ notify }) {
  const { leads, loading, error } = useLeads("enquiries");
  if (loading) return <p className="mt-10 text-center text-sm text-bone/50">Loading…</p>;
  return (
    <div>
      <p className="text-sm text-bone/60">{leads.length} {leads.length === 1 ? "message" : "messages"} from the Contact form · {leads.filter((l) => l.status === "new").length} new</p>
      {error && <p className="mt-4 rounded-xl bg-ruby/15 p-3 text-sm font-semibold text-ruby">Couldn't load: {error}</p>}
      {!leads.length ? (
        <div className="mt-8 rounded-2xl border border-dashed border-white/20 p-12 text-center">
          <Inbox size={30} className="mx-auto text-bone/40" />
          <p className="mt-4 font-display text-2xl font-bold">No messages yet</p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-bone/55">Send a message from the website's Contact page and it will show up here.</p>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {leads.map((l) => (
            <li key={l.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display text-lg font-bold">{l.name}</span>
                <span className="text-sm text-bone/50">{l.phone}</span>
                <span className="ml-auto text-xs text-bone/40">{new Date(l.created_at).toLocaleString("en-ZA", { dateStyle: "medium", timeStyle: "short" })}</span>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm text-bone/80">{l.message}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a href={waTo(l.phone, `Hi ${l.name}, it's ${BRAND.name}. Thanks for your message.`)} target="_blank" rel="noreferrer" className="btn-sun !px-4 !py-2 text-xs"><MessageCircle size={14} /> Reply on WhatsApp</a>
                <a href={`tel:${l.phone}`} className="btn-ghost !px-4 !py-2 text-xs"><Phone size={14} /> Call</a>
                <select value={l.status} onChange={async (e) => { const r = await updateLead("enquiries", l.id, { status: e.target.value }); if (r.error) notify(r.error, "error"); }} aria-label="Status" className="field !w-auto !py-2 text-xs font-bold [&>option]:text-black">
                  {STATUSES.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
                </select>
                <button onClick={async () => { if (!window.confirm(`Delete the message from ${l.name}?`)) return; const r = await deleteLead("enquiries", l.id); r.error ? notify(r.error, "error") : notify("Deleted."); }} aria-label="Delete message" className="ml-auto grid h-9 w-9 place-items-center rounded-full text-ruby hover:bg-ruby/15"><Trash2 size={16} /></button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
