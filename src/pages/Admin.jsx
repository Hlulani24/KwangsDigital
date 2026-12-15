import React, { useCallback, useEffect, useState } from "react";
import { LogOut, ExternalLink, CheckCircle2, AlertTriangle } from "lucide-react";
import AdminLogin from "../components/admin/AdminLogin.jsx";
import DashboardTab from "../components/admin/DashboardTab.jsx";
import BookingsTab from "../components/admin/BookingsTab.jsx";
import CollectionTab from "../components/admin/CollectionTab.jsx";
import EnquiriesTab from "../components/admin/EnquiriesTab.jsx";
import SettingsTab from "../components/admin/SettingsTab.jsx";
import { LogoMark } from "../components/Logo.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { useLeads } from "../lib/db.js";
import { IS_SUPABASE } from "../lib/supabase.js";
import { href } from "../lib/router.js";
import { setBadge, useAdminManifest, useInstall, permission } from "../lib/pwa.js";

const TABS = [
  ["dashboard", "Dashboard"],
  ["bookings", "Bookings"],
  ["packages", "Packages"],
  ["addons", "Add-ons"],
  ["clients", "Clients & work"],
  ["team", "Team"],
  ["reviews", "Testimonials"],
  ["enquiries", "Messages"],
  ["settings", "Settings"],
];

export default function Admin() {
  const auth = useAuth();
  const [tab, setTab] = useState("dashboard");
  const [toast, setToast] = useState(null);

  const bookings = useLeads("bookings");
  const enquiries = useLeads("enquiries");
  const badge = {
    bookings: bookings.leads.filter((l) => l.status === "new").length,
    enquiries: enquiries.leads.filter((l) => l.status === "new").length,
  };

  useAdminManifest();
  const total = badge.bookings + badge.enquiries;
  useEffect(() => { setBadge(total); }, [total]);
  const { installed } = useInstall();

  const notify = useCallback((message, kind = "ok") => setToast({ message, kind, id: Date.now() }), []);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  if (auth.loading) return <main className="grid min-h-screen place-items-center bg-ink text-sm text-bone/50">Loading…</main>;
  if (!auth.user) return <AdminLogin auth={auth} />;

  return (
    <main className="min-h-screen bg-ink">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-4">
          <div className="flex items-center gap-3">
            <LogoMark size={48} />
            <div>
              <p className="font-display text-xl font-extrabold leading-none">Kwangs Digital</p>
              <p className="mt-1 text-[0.65rem] font-bold uppercase tracking-widest text-bone/50">Owner dashboard · {IS_SUPABASE ? "Live" : "Demo mode"}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a href={href()} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2 text-xs">View site <ExternalLink size={13} /></a>
            <button onClick={auth.signOut} className="btn-ghost !px-4 !py-2 text-xs" aria-label="Sign out"><LogOut size={14} /> <span className="hidden sm:inline">Sign out</span></button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-5 no-scrollbar" aria-label="Admin sections">
          {TABS.map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)} aria-current={tab === key}
              className={`relative shrink-0 border-b-2 px-4 py-3 font-display text-sm font-bold tracking-wide transition ${tab === key ? "border-sun text-white" : "border-transparent text-bone/55 hover:text-bone"}`}>
              {label}
              {!!badge[key] && <span className="ml-2 rounded-full bg-sun px-2 py-0.5 text-[0.65rem] font-extrabold text-white">{badge[key]}</span>}
            </button>
          ))}
        </nav>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-8">
        {!IS_SUPABASE && (
          <p className="mb-6 rounded-2xl border border-sun/30 bg-sun/10 p-4 text-sm leading-relaxed text-sky-200">
            <strong>Demo mode.</strong> No database is connected, so everything here is saved in this browser only, and the example bookings are sample data.
            Try editing a package price or adding a client, then open the website to see it. Connect Supabase (see GO-LIVE.md) to make it permanent.
          </p>
        )}
        {tab === "dashboard" && (!installed || permission() !== "granted") && (
          <button onClick={() => setTab("settings")} className="mb-6 flex w-full items-center justify-between gap-3 rounded-2xl border border-sun/30 bg-sun/10 p-4 text-left text-sm font-semibold text-sky-100">
            <span>Get alerts on your phone: install the app and turn on notifications.</span><span className="shrink-0 text-sun">Set up →</span>
          </button>
        )}
        {tab === "dashboard" && <DashboardTab go={setTab} notify={notify} />}
        {tab === "bookings" && <BookingsTab notify={notify} />}
        {["packages", "addons", "clients", "reviews", "team"].includes(tab) && <CollectionTab key={tab} name={tab} notify={notify} />}
        {tab === "enquiries" && <EnquiriesTab notify={notify} />}
        {tab === "settings" && <SettingsTab auth={auth} notify={notify} />}
      </div>

      {toast && (
        <div key={toast.id} role="status" className={`fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full px-5 py-3 text-sm font-bold shadow-2xl ${toast.kind === "error" ? "bg-ruby text-white" : "bg-sun text-white"}`}>
          {toast.kind === "error" ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
          {toast.message}
        </div>
      )}
    </main>
  );
}
