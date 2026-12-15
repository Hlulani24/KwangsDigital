import React, { useEffect, useState } from "react";
import { BellRing, Check, Download, Smartphone, Send } from "lucide-react";
import { IS_SUPABASE } from "../../lib/supabase.js";
import { disablePush, enablePush, currentSubscription, isIOS, isStandalone, permission, pushSupported, testNotification, useInstall } from "../../lib/pwa.js";

export default function AppSetup({ email, notify }) {
  const { canInstall, installed, install } = useInstall();
  const [perm, setPerm] = useState(permission());
  const [subscribed, setSubscribed] = useState(false);
  const [busy, setBusy] = useState(false);
  const ios = isIOS();
  const needsHome = ios && !isStandalone();

  useEffect(() => { currentSubscription().then((s) => setSubscribed(!!s)).catch(() => {}); }, [perm]);

  async function turnOn() {
    setBusy(true);
    const r = await enablePush(email);
    setBusy(false);
    setPerm(permission());
    r.error ? notify(r.error, "error") : notify("Notifications are on for this device.");
  }
  async function turnOff() { await disablePush(); setSubscribed(false); setPerm(permission()); notify("Notifications turned off for this device."); }
  async function test() { const r = await testNotification(); r.error ? notify(r.error, "error") : notify("Test sent. Check your notifications."); }

  const on = perm === "granted";
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sun/15 text-sun"><Smartphone size={21} /></span>
        <div>
          <h2 className="font-display text-xl font-extrabold">Use it as an app</h2>
          <p className="text-sm text-bone/55">Install on your phone and get alerts for new bookings and messages.</p>
        </div>
      </div>

      <ol className="mt-6 space-y-5">
        <li className="flex gap-4">
          <span className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-extrabold ${installed ? "bg-mint text-ink" : "bg-white/10"}`}>{installed ? <Check size={14} /> : 1}</span>
          <div className="min-w-0 flex-1">
            <p className="font-semibold">Install the app</p>
            {installed ? <p className="mt-1 text-sm text-bone/55">Installed. You're using the app.</p>
              : canInstall ? <button onClick={async () => { const ok = await install(); ok && notify("App installed."); }} className="btn-sun mt-2 !px-5 !py-2.5 text-xs"><Download size={14} /> Install app</button>
              : ios ? <p className="mt-1 text-sm leading-relaxed text-bone/60">On iPhone: open this page in <b>Safari</b>, tap the <b>Share</b> button, choose <b>Add to Home Screen</b>, then open the new icon.</p>
              : <p className="mt-1 text-sm leading-relaxed text-bone/60">In Chrome tap the <b>⋮ menu</b> then <b>Install app</b> (or <b>Add to Home screen</b>). If you don't see it, open the live website link, not this preview.</p>}
          </div>
        </li>
        <li className="flex gap-4">
          <span className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-extrabold ${on ? "bg-mint text-ink" : "bg-white/10"}`}>{on ? <Check size={14} /> : 2}</span>
          <div className="min-w-0 flex-1">
            <p className="font-semibold">Turn on notifications</p>
            {needsHome ? <p className="mt-1 text-sm text-bone/60">On iPhone, notifications only work after you add the app to the Home Screen (step 1) and open it from there.</p>
              : !pushSupported() ? <p className="mt-1 text-sm text-bone/60">This browser can't show notifications.</p>
              : perm === "denied" ? <p className="mt-1 text-sm text-ruby">Blocked. Open your phone's site settings for this website, allow Notifications, then come back.</p>
              : on && (subscribed || !IS_SUPABASE) ? <div className="mt-2 flex flex-wrap gap-2"><button onClick={test} className="btn-ghost !px-4 !py-2 text-xs"><Send size={13} /> Send test</button><button onClick={turnOff} className="btn-ghost !px-4 !py-2 text-xs">Turn off</button></div>
              : on ? <div className="mt-2 flex flex-wrap gap-2"><button onClick={turnOn} disabled={busy} className="btn-sun !px-5 !py-2.5 text-xs"><BellRing size={14} /> Finish setup</button><button onClick={test} className="btn-ghost !px-4 !py-2 text-xs"><Send size={13} /> Send test</button></div>
              : <button onClick={turnOn} disabled={busy} className="btn-sun mt-2 !px-5 !py-2.5 text-xs disabled:opacity-60"><BellRing size={14} /> Turn on notifications</button>}
            {!IS_SUPABASE && on && <p className="mt-2 text-xs text-sun">Demo mode: the test works on this device. Real alerts for new bookings start once Supabase is connected (see GO-LIVE.md).</p>}
          </div>
        </li>
      </ol>
      <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-bone/45">The number on the app icon shows how many new bookings and messages are waiting. Do this once on each phone or laptop that should get alerts.</p>
    </section>
  );
}
