import { useCallback, useEffect, useState } from "react";
import { supabase, IS_SUPABASE } from "./supabase.js";
import { SEED, demoBookings } from "../data/seed.js";

/*
 * One data layer, two backends:
 *  - Supabase configured  → real database (shared, permanent).
 *  - Nothing configured   → DEMO mode: saved in this browser's localStorage only,
 *    so the whole admin panel can be tried with zero setup.
 *
 * Content collections (packages, add-ons, clients, reviews) share one table shape:
 *   id text · sort int · visible bool · data jsonb   — so adding a field never needs a migration.
 */

export const COLLECTIONS = ["packages", "addons", "clients", "reviews", "team"];
const LS = {
  packages: "chuks.demo.packages.v2",
  addons: "chuks.demo.addons.v2",
  team: "chuks.demo.team.v1",
  clients: "chuks.demo.clients.v1",
  reviews: "chuks.demo.reviews.v1",
  leads: "chuks.demo.leads.v1",
};
const EVT = "chuks-store-change";
const FULL_MSG = "Browser storage is full. Use a smaller photo.";

const readLS = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};
const writeLS = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(EVT));
    return null;
  } catch (e) {
    return e;
  }
};
export const notifyChange = () => window.dispatchEvent(new Event(EVT));

function useLive(load) {
  useEffect(() => {
    load();
    const on = () => load();
    window.addEventListener(EVT, on);
    window.addEventListener("storage", on);
    return () => {
      window.removeEventListener(EVT, on);
      window.removeEventListener("storage", on);
    };
  }, [load]);
}

/* ───────────── Content collections ───────────── */

const bySort = (a, b) => (a.sort ?? 0) - (b.sort ?? 0);

// Every column gets a real value (bulk inserts send missing fields as null).
const toRow = ({ id, sort, visible, ...data }) => ({
  id,
  sort: Number.isFinite(sort) ? sort : 0,
  visible: visible !== false,
  data,
});
const fromRow = (r) => ({ ...(r.data || {}), id: r.id, sort: r.sort ?? 0, visible: r.visible !== false });

export async function fetchCollection(name, { admin = false } = {}) {
  const seed = SEED[name].slice().sort(bySort);
  if (!IS_SUPABASE) {
    const list = (readLS(LS[name], null) ?? seed).slice().sort(bySort);
    return { items: admin ? list : list.filter((x) => x.visible), error: null };
  }
  let q = supabase.from(name).select("*").order("sort", { ascending: true });
  if (!admin) q = q.eq("visible", true);
  const { data, error } = await q;
  if (error) return { items: admin ? [] : seed.filter((x) => x.visible), error: error.message };
  return { items: data.map(fromRow), error: null };
}

export async function saveItem(name, item) {
  if (IS_SUPABASE) {
    const { error } = await supabase.from(name).upsert(toRow(item));
    if (!error) notifyChange();
    return error ? { error: error.message } : {};
  }
  const list = readLS(LS[name], SEED[name]).slice();
  const i = list.findIndex((x) => x.id === item.id);
  if (i >= 0) list[i] = item;
  else list.push(item);
  return writeLS(LS[name], list) ? { error: FULL_MSG } : {};
}

export async function deleteItem(name, id) {
  if (IS_SUPABASE) {
    const { error } = await supabase.from(name).delete().eq("id", id);
    if (!error) notifyChange();
    return error ? { error: error.message } : {};
  }
  const list = readLS(LS[name], SEED[name]).filter((x) => x.id !== id);
  return writeLS(LS[name], list) ? { error: FULL_MSG } : {};
}

// Live mode: add any starter items that aren't in the database yet (never overwrites edits).
export async function addMissingStarter(names = COLLECTIONS) {
  if (!IS_SUPABASE) return { added: 0 };
  let added = 0;
  for (const name of names) {
    const { data, error } = await supabase.from(name).select("id");
    if (error) return { error: error.message };
    const have = new Set((data || []).map((r) => r.id));
    const fresh = SEED[name].filter((x) => !have.has(x.id));
    if (!fresh.length) continue;
    const { error: e2 } = await supabase.from(name).insert(fresh.map(toRow));
    if (e2) return { error: e2.message };
    added += fresh.length;
  }
  notifyChange();
  return { added };
}

// Demo mode: forget every local edit and booking.
export function resetDemo() {
  Object.values(LS).forEach((k) => localStorage.removeItem(k));
  notifyChange();
}

export function nextSort(list) {
  return list.length ? Math.max(...list.map((p) => p.sort ?? 0)) + 1 : 0;
}

export function useCollection(name, { admin = false } = {}) {
  const [state, setState] = useState(() =>
    IS_SUPABASE ? { items: [], error: null, loading: true } : { ...localInstant(name, admin), loading: false }
  );
  const load = useCallback(async () => {
    const r = await fetchCollection(name, { admin });
    setState({ ...r, loading: false });
  }, [name, admin]);
  useLive(load);
  return { ...state, reload: load };
}

function localInstant(name, admin) {
  const list = (readLS(LS[name], null) ?? SEED[name]).slice().sort(bySort);
  return { items: admin ? list : list.filter((x) => x.visible), error: null };
}

/* ───────────── Bookings & enquiries ───────────── */

export const LEAD_TABLES = ["bookings", "enquiries"];

const readLeads = () => {
  const all = readLS(LS.leads, null);
  if (all) return all;
  return { bookings: demoBookings(), enquiries: [] }; // demo mode starts with example bookings
};

export function saveLeadLocally(table, row) {
  const all = readLeads();
  all[table] = [
    { id: crypto.randomUUID(), created_at: new Date().toISOString(), status: "new", ...row },
    ...(all[table] || []),
  ];
  writeLS(LS.leads, all);
}

export async function fetchLeads(table) {
  if (IS_SUPABASE) {
    const { data, error } = await supabase.from(table).select("*").order("created_at", { ascending: false });
    return { leads: data || [], error: error?.message || null };
  }
  return { leads: readLeads()[table] || [], error: null };
}

export async function updateLead(table, id, patch) {
  if (IS_SUPABASE) {
    const { error } = await supabase.from(table).update(patch).eq("id", id);
    if (!error) notifyChange();
    return error ? { error: error.message } : {};
  }
  const all = readLeads();
  all[table] = (all[table] || []).map((l) => (l.id === id ? { ...l, ...patch } : l));
  writeLS(LS.leads, all);
  return {};
}

export async function deleteLead(table, id) {
  if (IS_SUPABASE) {
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (!error) notifyChange();
    return error ? { error: error.message } : {};
  }
  const all = readLeads();
  all[table] = (all[table] || []).filter((l) => l.id !== id);
  writeLS(LS.leads, all);
  return {};
}

export function useLeads(table) {
  const [state, setState] = useState({ leads: [], error: null, loading: true });
  const load = useCallback(async () => {
    const r = await fetchLeads(table);
    setState({ ...r, loading: false });
  }, [table]);
  useLive(load);
  return { ...state, reload: load };
}

/* ───────────── Which call slots are already taken (public, no personal details) ───────────── */

const ACTIVE = ["new", "confirmed"];

export async function fetchBookedSlots() {
  if (IS_SUPABASE) {
    const { data, error } = await supabase.rpc("booked_slots");
    return error ? [] : (data || []).map((r) => ({ date: r.booking_date, time: r.booking_time }));
  }
  return (readLeads().bookings || [])
    .filter((b) => ACTIVE.includes(b.status))
    .map((b) => ({ date: b.booking_date, time: b.booking_time }));
}

export function useBookedSlots() {
  const [slots, setSlots] = useState([]);
  const load = useCallback(async () => setSlots(await fetchBookedSlots()), []);
  useLive(load);
  return { slots, reload: load };
}

/** One call at a time: a date + time is taken as soon as one active booking holds it. */
export const slotTaken = (slots, date, time) => slots.some((s) => s.date === date && s.time === time);
