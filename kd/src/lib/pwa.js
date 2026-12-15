import { useEffect, useState, useCallback } from "react";
import { supabase, IS_SUPABASE } from "./supabase.js";
import { envVar } from "./env.js";

const VAPID = envVar("VITE_VAPID_PUBLIC_KEY");

export const swSupported = () => typeof navigator !== "undefined" && "serviceWorker" in navigator;
export const pushSupported = () => swSupported() && "PushManager" in window && "Notification" in window;
export const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
export const isStandalone = () => window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone === true;

export function registerSW() {
  if (!swSupported() || !import.meta.env.PROD) return;
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch((e) => console.warn("SW failed", e)));
}

/** Use the admin manifest while the owner is in the dashboard, so "Install" creates an Admin app that opens straight to it. */
export function useAdminManifest() {
  useEffect(() => {
    const link = document.querySelector('link[rel="manifest"]');
    if (!link) return;
    const prev = link.getAttribute("href");
    link.setAttribute("href", "/admin.webmanifest");
    return () => link.setAttribute("href", prev || "/manifest.webmanifest");
  }, []);
}

let deferred = null;
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; window.dispatchEvent(new Event("kd-install-ready")); });
}
export function useInstall() {
  const [ready, setReady] = useState(!!deferred);
  const [installed, setInstalled] = useState(typeof window !== "undefined" && isStandalone());
  useEffect(() => {
    const on = () => setReady(!!deferred);
    const done = () => { setInstalled(true); deferred = null; setReady(false); };
    window.addEventListener("kd-install-ready", on);
    window.addEventListener("appinstalled", done);
    return () => { window.removeEventListener("kd-install-ready", on); window.removeEventListener("appinstalled", done); };
  }, []);
  const install = useCallback(async () => {
    if (!deferred) return false;
    deferred.prompt();
    const { outcome } = await deferred.userChoice;
    deferred = null; setReady(false);
    return outcome === "accepted";
  }, []);
  return { canInstall: ready, installed, install };
}

/** Sets the number on the app icon (Android, Windows, and iPhone once installed). Falls back to the tab title. */
export function setBadge(n) {
  try {
    if (n > 0) navigator.setAppBadge?.(n); else navigator.clearAppBadge?.();
  } catch { /* unsupported */ }
  document.title = n > 0 ? `(${n}) Kwangs Digital Admin` : "Kwangs Digital Admin";
}

const b64 = (s) => {
  const p = "=".repeat((4 - (s.length % 4)) % 4);
  const raw = atob((s + p).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
};

export const permission = () => (typeof Notification === "undefined" ? "unsupported" : Notification.permission);

export async function currentSubscription() {
  if (!pushSupported()) return null;
  const reg = await navigator.serviceWorker.ready;
  return reg.pushManager.getSubscription();
}

/** Ask permission, subscribe this device and store it so the server can send alerts to it. */
export async function enablePush(email) {
  if (!pushSupported()) return { error: "This browser can't show notifications. On iPhone, add the app to the Home Screen first." };
  const perm = await Notification.requestPermission();
  if (perm !== "granted") return { error: "Notifications are blocked. Allow them in your phone's site settings, then try again." };
  const reg = await navigator.serviceWorker.ready;
  if (!VAPID) return IS_SUPABASE ? { error: "Notifications aren't set up on the server yet (VITE_VAPID_PUBLIC_KEY is missing). See GO-LIVE.md." } : { ok: true, local: true }; // demo: test works locally
  try {
    const sub = (await reg.pushManager.getSubscription()) || (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(VAPID) }));
    if (IS_SUPABASE) {
      const j = sub.toJSON();
      const { error } = await supabase.from("push_subscriptions").upsert({ endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, email: email || null }, { onConflict: "endpoint" });
      if (error) return { error: error.message };
    }
    return { ok: true };
  } catch (e) {
    return { error: e.message || "Could not turn on notifications." };
  }
}

export async function disablePush() {
  const sub = await currentSubscription();
  if (!sub) return { ok: true };
  const endpoint = sub.endpoint;
  await sub.unsubscribe().catch(() => {});
  if (IS_SUPABASE) await supabase.from("push_subscriptions").delete().eq("endpoint", endpoint);
  return { ok: true };
}

export async function testNotification() {
  if (permission() !== "granted") return { error: "Turn on notifications first." };
  const reg = await navigator.serviceWorker.ready;
  await reg.showNotification("New booking: Lerato Mokoena", { body: "Business package · Tomorrow 10:00", icon: "/images/icon-192.png", badge: "/images/icon-192.png", tag: "kd-test", data: { url: "/#/admin" } });
  setBadge(1);
  return { ok: true };
}
