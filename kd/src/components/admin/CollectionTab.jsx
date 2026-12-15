import React, { useState } from "react";
import { createPortal } from "react-dom";
import { ArrowDown, ArrowUp, Eye, EyeOff, Pencil, Plus, Trash2, X, Loader2, DownloadCloud } from "lucide-react";
import { useCollection, saveItem, deleteItem, nextSort, addMissingStarter } from "../../lib/db.js";
import { IS_SUPABASE } from "../../lib/supabase.js";
import { fmtMoney } from "../../config.js";
import ClientMark from "../ClientMark.jsx";
import PhotoField from "./PhotoField.jsx";

/*
 * One editor for every list on the site. Each entry says what its items are called,
 * how a row looks, and which fields the form shows.
 */
const SCHEMAS = {
  packages: {
    label: "Package", plural: "Packages",
    intro: "The prices clients see on the Services page, the home page and the booking form. Change a price here and it updates everywhere.",
    title: (x) => x.name, sub: (x) => `${x.price != null && x.price !== "" ? fmtMoney(x.price) : "Custom quote"} · ${x.pageLabel || ""}${x.popular ? " · Most popular" : ""}`,
    blank: { name: "", price: 1500, pageLabel: "4 pages", pages: 4, blurb: "", features: [], popular: false },
    fields: [
      { k: "name", label: "Package name", type: "text", required: true, ph: "e.g. Starter" },
      { k: "price", label: "Price (R). Leave empty for “Custom quote”", type: "number" },
      { k: "priceNote", label: "Small note under the price (optional)", type: "text", ph: "e.g. once-off price, or from · quoted after a call" },
      { k: "pageLabel", label: "Pages label", type: "text", ph: "e.g. 4 pages" },
      { k: "blurb", label: "Short description", type: "textarea" },
      { k: "features", label: "What's included (one per line)", type: "lines", rows: 6 },
      { k: "popular", label: "Highlight as “Most popular”", type: "toggle" },
    ],
  },
  addons: {
    label: "Add-on", plural: "Add-ons",
    intro: "Extras clients can tick on the booking form (extra pages, logo, hosting…). The total updates automatically.",
    title: (x) => x.name, sub: (x) => `+ ${fmtMoney(x.price)} ${x.note || ""}${x.multi ? " · can add several" : ""}`,
    blank: { name: "", price: 300, note: "once-off", desc: "", multi: false },
    fields: [
      { k: "name", label: "Name", type: "text", required: true },
      { k: "price", label: "Price (R)", type: "number" },
      { k: "note", label: "Note", type: "text", ph: "e.g. per page, once-off, per month" },
      { k: "desc", label: "Explanation shown on the Services page (optional)", type: "textarea" },
      { k: "multi", label: "Client can add several (like extra pages)", type: "toggle" },
    ],
  },
  clients: {
    label: "Client", plural: "Clients & work",
    intro: "Businesses you've built for. They appear on the Work page, the logo strip on the home page and the client counter.",
    title: (x) => x.name, sub: (x) => [x.category, x.url?.replace(/^https?:\/\//, "")].filter(Boolean).join(" · "),
    blank: { name: "", category: "", url: "", blurb: "", tags: [], phone: "", email: "", featured: false, logo: [], shot: [] },
    photos: [
      { k: "logo", label: "Client logo (PNG with transparent background works best)", max: 1, alpha: true, contain: true, size: 600 },
      { k: "shot", label: "Website screenshot (optional, shown on the project card)", max: 1, size: 1400 },
    ],
    fields: [
      { k: "name", label: "Business name", type: "text", required: true },
      { k: "category", label: "Category", type: "text", ph: "e.g. Healthcare, Fashion & retail", list: "categories" },
      { k: "url", label: "Website link", type: "text", ph: "https://…" },
      { k: "blurb", label: "What you built for them", type: "textarea" },
      { k: "tags", label: "Technologies (separate with commas)", type: "tags", ph: "React, Supabase, Booking" },
      { k: "phone", label: "Client phone (optional)", type: "text" },
      { k: "email", label: "Client email (optional)", type: "text" },
      { k: "featured", label: "Feature on the home page", type: "toggle" },
    ],
  },
  team: {
    label: "Team member", plural: "Team",
    intro: "The people shown under “Meet the team” on the About page. Add a photo, name and role for every member.",
    title: (x) => x.name, sub: (x) => x.role || "",
    blank: { name: "", role: "", bio: "", photo: [] },
    photos: [{ k: "photo", label: "Photo (a clear head-and-shoulders picture works best)", max: 1, size: 900 }],
    fields: [
      { k: "name", label: "Full name", type: "text", required: true },
      { k: "role", label: "Role", type: "text", ph: "e.g. Founder & Lead Developer" },
      { k: "bio", label: "Short bio", type: "textarea" },
    ],
  },
  reviews: {
    label: "Testimonial", plural: "Testimonials",
    intro: "Client reviews shown on the home page. Only add real ones.",
    title: (x) => x.author, sub: (x) => `${"★".repeat(x.rating || 5)} · ${x.text}`,
    blank: { author: "", role: "", rating: 5, text: "" },
    fields: [
      { k: "author", label: "Client name", type: "text", required: true },
      { k: "role", label: "Role & business", type: "text", ph: "e.g. Manager · Health Connect Clinic" },
      { k: "rating", label: "Stars", type: "select", options: [5, 4, 3, 2, 1] },
      { k: "text", label: "What they said", type: "textarea", required: true },
    ],
  },
};

const slug = (s) => (s || "item").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);

function Editor({ name, draft: start, onClose, onSaved, notify }) {
  const S = SCHEMAS[name];
  const { items: all } = useCollection(name, { admin: true });
  const [d, setD] = useState(() => ({
    ...start,
    features: Array.isArray(start.features) ? start.features.join("\n") : start.features,
    tags: Array.isArray(start.tags) ? start.tags.join(", ") : start.tags,
  }));
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setD((x) => ({ ...x, [k]: v }));
  const isNew = !start.id;

  async function save(e) {
    e.preventDefault();
    for (const f of S.fields) if (f.required && !String(d[f.k] ?? "").trim()) return notify(`${f.label} is required.`, "error");
    setBusy(true);
    const clean = { ...d, id: d.id || `${slug(S.title(d))}-${Math.random().toString(36).slice(2, 6)}` };
    for (const f of S.fields) {
      if (f.type === "number") clean[f.k] = d[f.k] === "" || d[f.k] == null ? null : Number(d[f.k]);
      if (f.type === "lines") clean[f.k] = String(d[f.k] || "").split("\n").map((x) => x.trim()).filter(Boolean);
      if (f.type === "tags") clean[f.k] = String(d[f.k] || "").split(",").map((x) => x.trim()).filter(Boolean);
    }
    if (name === "reviews") clean.rating = Number(clean.rating) || 5;
    if (name === "clients" && clean.url && !/^https?:\/\//i.test(clean.url)) clean.url = `https://${clean.url.trim()}`;
    if (name === "packages") clean.pages = Number(String(clean.pageLabel).match(/\d+/)?.[0]) || null;
    const r = await saveItem(name, clean);
    setBusy(false);
    if (r.error) return notify(r.error, "error");
    notify(isNew ? "Added." : "Saved.");
    onSaved();
  }

  const cats = [...new Set((name === "clients" ? all : []).map((c) => c.category).filter(Boolean))];

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose} role="dialog" aria-modal="true">
      <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-coal sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-white/10 p-5">
          <h2 className="font-display text-2xl font-extrabold">{isNew ? `Add ${S.label.toLowerCase()}` : `Edit ${S.label.toLowerCase()}`}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10"><X size={18} /></button>
        </div>
        <div className="space-y-5 overflow-y-auto p-5">
          {S.photos?.map((p) => (
            <div key={p.k}>
              <p className="eyebrow mb-2 text-[0.62rem] text-bone/50">{p.label}</p>
              <PhotoField images={d[p.k] || []} max={p.max} alpha={p.alpha} contain={p.contain} size={p.size} onChange={(v) => set(p.k, v)} />
            </div>
          ))}
          {S.fields.map((f) => (
            <label key={f.k} className="block">
              {f.type === "toggle" ? (
                <span className="flex cursor-pointer items-center gap-3 text-sm font-semibold">
                  <input type="checkbox" checked={!!d[f.k]} onChange={(e) => set(f.k, e.target.checked)} className="h-5 w-5 accent-[#5f82ff]" />
                  {f.label}
                </span>
              ) : (
                <>
                  <span className="eyebrow mb-2 block text-[0.62rem] text-bone/50">{f.label}</span>
                  {f.type === "textarea" || f.type === "lines" ? (
                    <textarea rows={f.rows || 3} value={d[f.k] ?? ""} onChange={(e) => set(f.k, e.target.value)} className="field" placeholder={f.ph} />
                  ) : f.type === "select" ? (
                    <select value={d[f.k] ?? f.options[0]} onChange={(e) => set(f.k, e.target.value)} className="field [&>option]:text-black">
                      {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input type={f.type === "number" ? "number" : "text"} min={f.type === "number" ? 0 : undefined} list={f.list} value={d[f.k] ?? ""} onChange={(e) => set(f.k, e.target.value)} className="field" placeholder={f.ph} />
                  )}
                </>
              )}
            </label>
          ))}
          {name === "clients" && <datalist id="categories">{cats.map((c) => <option key={c} value={c} />)}</datalist>}
          <label className="flex cursor-pointer items-center gap-3 border-t border-white/10 pt-5 text-sm font-semibold">
            <input type="checkbox" checked={d.visible !== false} onChange={(e) => set("visible", e.target.checked)} className="h-5 w-5 accent-[#5f82ff]" />
            Show on the website
          </label>
        </div>
        <div className="flex gap-3 border-t border-white/10 p-4">
          <button type="button" onClick={onClose} className="btn-ghost flex-1">Cancel</button>
          <button disabled={busy} className="btn-sun flex-1 disabled:opacity-60">{busy ? <Loader2 size={17} className="animate-spin" /> : "Save"}</button>
        </div>
      </form>
    </div>,
    document.body
  );
}

export default function CollectionTab({ name, notify }) {
  const S = SCHEMAS[name];
  const { items, loading, error, reload } = useCollection(name, { admin: true });
  const [editing, setEditing] = useState(null);
  const [seeding, setSeeding] = useState(false);

  async function move(i, dir) {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const a = items[i], b = items[j];
    await saveItem(name, { ...a, sort: b.sort === a.sort ? b.sort + dir : b.sort });
    await saveItem(name, { ...b, sort: a.sort });
  }
  async function toggle(x) {
    const r = await saveItem(name, { ...x, visible: !x.visible });
    if (r.error) notify(r.error, "error");
  }
  async function remove(x) {
    if (!window.confirm(`Delete "${S.title(x)}"? This can't be undone.`)) return;
    const r = await deleteItem(name, x.id);
    r.error ? notify(r.error, "error") : notify("Deleted.");
  }
  async function seed() {
    setSeeding(true);
    const r = await addMissingStarter();
    setSeeding(false);
    r.error ? notify(r.error, "error") : notify(r.added ? `Added ${r.added} starter items.` : "Everything is already there.");
    reload();
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-xl text-sm text-bone/60">{S.intro}</p>
        <button onClick={() => setEditing({ ...S.blank, sort: nextSort(items), visible: true })} className="btn-sun !px-5 !py-3 text-xs"><Plus size={15} /> Add {S.label.toLowerCase()}</button>
      </div>
      {IS_SUPABASE && !items.length && !loading && (
        <button onClick={seed} disabled={seeding} className="btn-ghost mt-4 !py-2.5 text-xs">{seeding ? <Loader2 size={14} className="animate-spin" /> : <DownloadCloud size={14} />} Load starter content</button>
      )}
      {error && <p className="mt-4 rounded-xl bg-ruby/15 p-3 text-sm font-semibold text-ruby">Couldn't load: {error}</p>}

      {loading ? (
        <p className="mt-10 text-center text-sm text-bone/50">Loading…</p>
      ) : !items.length ? (
        <p className="mt-8 rounded-2xl border border-dashed border-white/20 p-12 text-center text-sm text-bone/55">Nothing here yet. Tap “Add {S.label.toLowerCase()}”.</p>
      ) : (
        <ul className="mt-6 space-y-3">
          {items.map((x, i) => (
            <li key={x.id} className={`flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 ${x.visible ? "" : "opacity-55"}`}>
              {name === "clients" && <ClientMark client={x} size={48} rounded="rounded-xl" />}
              <button onClick={() => setEditing(x)} className="min-w-0 flex-1 text-left">
                <span className="block truncate font-display text-lg font-bold">{S.title(x)}</span>
                <span className="block truncate text-xs text-bone/50">{S.sub(x)}{!x.visible && " · hidden"}</span>
              </button>
              <div className="flex shrink-0 items-center">
                <button onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up" className="grid h-9 w-9 place-items-center rounded-full hover:text-sun disabled:opacity-20"><ArrowUp size={16} /></button>
                <button onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Move down" className="grid h-9 w-9 place-items-center rounded-full hover:text-sun disabled:opacity-20"><ArrowDown size={16} /></button>
                <button onClick={() => toggle(x)} aria-label={x.visible ? "Hide" : "Show"} className="grid h-9 w-9 place-items-center rounded-full hover:text-sun">{x.visible ? <Eye size={16} /> : <EyeOff size={16} />}</button>
                <button onClick={() => setEditing(x)} aria-label="Edit" className="grid h-9 w-9 place-items-center rounded-full hover:text-sun"><Pencil size={16} /></button>
                <button onClick={() => remove(x)} aria-label="Delete" className="grid h-9 w-9 place-items-center rounded-full text-ruby hover:bg-ruby/15"><Trash2 size={16} /></button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {editing && <Editor name={name} draft={editing} notify={notify} onClose={() => setEditing(null)} onSaved={() => setEditing(null)} />}
    </div>
  );
}
