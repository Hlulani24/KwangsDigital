# Chuks Designs — go live

**Try it now (no setup):** `npm install` → `npm run dev`. Admin: `#/admin`, passcode `chuks-demo`. Demo mode saves in the browser only.

## Make it real
1. **Supabase**: new project → SQL Editor → paste `supabase/schema.sql` → Run. Uncomment the `insert into admins` line with your email, run it, then Authentication → Users → add that same email + password.
2. **Cloudinary** (logos/screenshots): Settings → Upload → add an *unsigned* upload preset. Note cloud name + preset.
3. **EmailJS**: service + two templates (booking, contact). Booking template fields: name, phone, email, business, project_type, package, addons, estimate, date, time, idea, reference. Contact: name, phone, message.
4. **GitHub → Render**: push the project, New → Static Site (render.yaml is included). Add environment variables:
   `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_CLOUDINARY_CLOUD_NAME`, `VITE_CLOUDINARY_UPLOAD_PRESET`, `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_BOOKING_TEMPLATE_ID`, `VITE_EMAILJS_CONTACT_TEMPLATE_ID`.
5. Open `/#/admin` → Clients & work → **Load starter content**, then upload each client's real logo and screenshot.

Business details (phone, email, call hours, Sunday closed) live in `src/config.js`. Prices are edited in Admin → Packages / Add-ons.




git init
git branch -M main
git remote add origin https://github.com/Hlulani24/chuks-designs.git
git add .
git commit -m "first commit"
git push -u origin main