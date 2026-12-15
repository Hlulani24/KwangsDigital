> **Easiest database set-up:** open `supabase/kwangs-digital-database.sql`, paste all of it into Supabase → SQL Editor and press Run. It creates every table, the security rules, the admin (kwangsdigital@gmail.com) and the starter content. Then add that same email and a password under Authentication → Users.

# Kwangs Digital — go live

**Try it now (no setup):** `npm install` → `npm run dev`. Admin: `#/admin`, passcode `chuks-demo`. Demo mode saves in the browser only.

## Make it real
1. **Supabase**: new project → SQL Editor → paste `supabase/schema.sql` → Run. Uncomment the `insert into admins` line with your email, run it, then Authentication → Users → add that same email + password.
2. **Cloudinary** (logos/screenshots): Settings → Upload → add an *unsigned* upload preset. Note cloud name + preset.
3. **EmailJS**: service + two templates (booking, contact). Booking template fields: name, phone, email, business, project_type, package, addons, estimate, date, time, idea, reference. Contact: name, phone, message.
4. **GitHub → Render**: push the project, New → Static Site (render.yaml is included). Add environment variables:
   `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_CLOUDINARY_CLOUD_NAME`, `VITE_CLOUDINARY_UPLOAD_PRESET`, `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_BOOKING_TEMPLATE_ID`, `VITE_EMAILJS_CONTACT_TEMPLATE_ID`.
5. Open `/#/admin` → Clients & work → **Load starter content**, then upload each client's real logo and screenshot.

Business details (phone, email, call hours, Sunday closed) live in `src/config.js`. Prices are edited in Admin → Packages / Add-ons.

## Phone app + notifications (PWA)
The site is already installable. Real alerts for new bookings/messages need one-time setup:

1. **Make keys** (on your laptop, in any folder): `npx web-push generate-vapid-keys` → you get a Public and a Private key.
2. **Render** → Environment: add `VITE_VAPID_PUBLIC_KEY` = the **public** key. Redeploy.
3. **Supabase → SQL Editor**: re-run `supabase/schema.sql` (adds the `push_subscriptions` table).
4. **Supabase → Edge Functions → Deploy a new function** named `notify-admin`, paste `supabase/functions/notify-admin/index.ts`, and **turn OFF "Verify JWT"**.
   Edge Functions → Secrets: add `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` (the private key stays here only, never in Render), `VAPID_SUBJECT` = `mailto:malulekehlulani06@gmail.com`, `WEBHOOK_SECRET` = any long random text.
5. **Supabase → Database → Webhooks → Create** two webhooks, both type "Supabase Edge Functions" → `notify-admin`, method POST, event **Insert**, with HTTP header `x-webhook-secret` = your WEBHOOK_SECRET:
   one on table `bookings`, one on table `enquiries`.
6. **On each phone**: open the live site → `/#/admin` → sign in → Settings → *Install app* → *Turn on notifications* → *Send test*.

iPhone needs iOS 16.4+ and the app added to the Home Screen first (Safari → Share → Add to Home Screen).

