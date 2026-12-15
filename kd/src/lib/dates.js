// Local-time date helpers (never toISOString: it shifts the day in South Africa's timezone).
const p2 = (n) => String(n).padStart(2, "0");
export const isoLocal = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
export const todayISO = () => isoLocal(new Date());
export const parseISO = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const addDays = (iso, n) => {
  const d = parseISO(iso);
  d.setDate(d.getDate() + n);
  return isoLocal(d);
};
export const fmtDate = (iso, opts = { weekday: "short", day: "numeric", month: "short" }) =>
  iso ? parseISO(iso).toLocaleDateString("en-ZA", opts) : "";
export const relDay = (iso) => {
  const t = todayISO();
  if (iso === t) return "Today";
  if (iso === addDays(t, 1)) return "Tomorrow";
  return fmtDate(iso);
};
