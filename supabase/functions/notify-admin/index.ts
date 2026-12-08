// Sends a phone notification to every subscribed admin device when a booking or message arrives.
// Called by Supabase Database Webhooks (INSERT on bookings and enquiries).
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
webpush.setVapidDetails(Deno.env.get("VAPID_SUBJECT") ?? "mailto:admin@example.com", Deno.env.get("VAPID_PUBLIC_KEY")!, Deno.env.get("VAPID_PRIVATE_KEY")!);

Deno.serve(async (req) => {
  if (req.headers.get("x-webhook-secret") !== Deno.env.get("WEBHOOK_SECRET")) return new Response("unauthorized", { status: 401 });
  const { table, record } = await req.json();
  if (!record || !["bookings", "enquiries"].includes(table)) return new Response("ignored");

  const [b, m] = await Promise.all([
    db.from("bookings").select("id", { count: "exact", head: true }).eq("status", "new"),
    db.from("enquiries").select("id", { count: "exact", head: true }).eq("status", "new"),
  ]);
  const count = (b.count ?? 0) + (m.count ?? 0);

  const payload = JSON.stringify(
    table === "bookings"
      ? { title: `New booking: ${record.name}`, body: `${record.package ?? "Website"} · ${record.booking_date} at ${record.booking_time}`, count, tag: "booking", url: "/#/admin" }
      : { title: `New message from ${record.name}`, body: String(record.message ?? "").slice(0, 120), count, tag: "message", url: "/#/admin" },
  );

  const { data: subs } = await db.from("push_subscriptions").select("*");
  let sent = 0;
  await Promise.all((subs ?? []).map(async (s) => {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload);
      sent++;
    } catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) await db.from("push_subscriptions").delete().eq("endpoint", s.endpoint); // phone removed the app
    }
  }));
  return new Response(JSON.stringify({ sent }), { headers: { "content-type": "application/json" } });
});
