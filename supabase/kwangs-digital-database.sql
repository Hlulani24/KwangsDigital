-- KWANGS DIGITAL: complete database. Run this ONCE in Supabase -> SQL Editor (it is safe to run again).
--
-- Steps
--   1. Create a new Supabase project.
--   2. Open SQL Editor, paste this whole file, press Run.
--   3. Authentication -> Users -> Add user: email kwangsdigital@gmail.com and a strong password
--      (tick "Auto Confirm User"). That is your admin login.
--   4. Project Settings -> API: copy the Project URL and the anon / publishable key into Render
--      as VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, then redeploy.
--
-- What visitors can do: read visible packages/add-ons/clients/testimonials/team, send bookings & messages,
-- see which call slots are taken. Admins only (the email below): everything else.

create table if not exists public.admins (email text primary key);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

-- Admin account (also create this user under Authentication -> Users, see step 3 above):
insert into public.admins (email) values ('kwangsdigital@gmail.com') on conflict do nothing;
-- To allow another admin later: insert into public.admins (email) values ('someone@example.com');

do $$
declare t text;
begin
  foreach t in array array['packages','addons','clients','reviews','team'] loop
    execute format('create table if not exists public.%I (id text primary key, sort integer not null default 0, visible boolean not null default true, data jsonb not null default ''{}''::jsonb, updated_at timestamptz not null default now())', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "public reads visible" on public.%I', t);
    execute format('create policy "public reads visible" on public.%I for select to anon, authenticated using (visible or public.is_admin())', t);
    execute format('drop policy if exists "admins write" on public.%I', t);
    execute format('create policy "admins write" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

create table if not exists public.bookings (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  status        text not null default 'new' check (status in ('new','confirmed','completed','cancelled')),
  name          text not null check (char_length(name) between 1 and 120),
  phone         text not null check (char_length(phone) between 5 and 40),
  email         text check (char_length(email) <= 160),
  business      text check (char_length(business) <= 160),
  project_type  text check (char_length(project_type) <= 80),
  package       text check (char_length(package) <= 80),
  package_price numeric check (package_price is null or package_price >= 0),
  addons        jsonb not null default '[]'::jsonb check (jsonb_typeof(addons) = 'array' and jsonb_array_length(addons) <= 20),
  estimate      numeric check (estimate is null or estimate >= 0),
  idea          text check (char_length(idea) <= 3000),
  reference     text check (char_length(reference) <= 300),
  booking_date  date not null,
  booking_time  text not null check (booking_time ~ '^[0-2][0-9]:[0-5][0-9]$'),
  amount        numeric check (amount is null or amount >= 0),
  deposit_paid  boolean not null default false
);

-- One call per time slot.
create unique index if not exists bookings_one_per_slot on public.bookings (booking_date, booking_time) where status in ('new','confirmed');

create table if not exists public.enquiries (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status     text not null default 'new' check (status in ('new','contacted','done')),
  name       text not null check (char_length(name) between 1 and 120),
  phone      text not null check (char_length(phone) between 5 and 40),
  message    text not null check (char_length(message) between 1 and 2000)
);

alter table public.bookings  enable row level security;
alter table public.enquiries enable row level security;

drop policy if exists "anyone books" on public.bookings;
create policy "anyone books" on public.bookings for insert to anon, authenticated
  with check (status = 'new' and deposit_paid = false and amount is null and booking_date >= current_date);
drop policy if exists "anyone messages" on public.enquiries;
create policy "anyone messages" on public.enquiries for insert to anon, authenticated with check (status = 'new');
drop policy if exists "admins manage" on public.bookings;
create policy "admins manage" on public.bookings for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admins manage" on public.enquiries;
create policy "admins manage" on public.enquiries for all to authenticated using (public.is_admin()) with check (public.is_admin());

create or replace function public.booked_slots()
returns table (booking_date date, booking_time text)
language sql stable security definer set search_path = public as $$
  select b.booking_date, b.booking_time from public.bookings b
  where b.status in ('new','confirmed') and b.booking_date >= current_date - 1;
$$;
revoke all on function public.booked_slots() from public;
grant execute on function public.booked_slots() to anon, authenticated;

grant usage on schema public to anon, authenticated;
grant select on public.packages, public.addons, public.clients, public.reviews, public.team to anon;
grant insert on public.bookings, public.enquiries to anon;
grant select, insert, update, delete on public.packages, public.addons, public.clients, public.reviews, public.team, public.bookings, public.enquiries to authenticated;

-- ───────────── Push notifications (phone alerts for new bookings & messages) ─────────────
create table if not exists public.push_subscriptions (
  endpoint   text primary key,
  p256dh     text not null,
  auth       text not null,
  email      text,
  created_at timestamptz not null default now()
);
alter table public.push_subscriptions enable row level security;
drop policy if exists "admins manage subscriptions" on public.push_subscriptions;
create policy "admins manage subscriptions" on public.push_subscriptions for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select, insert, update, delete on public.push_subscriptions to authenticated;

-- ───────────── Starter content (packages, add-ons, 12 client sites, testimonials, team) ─────────────
-- Added only if missing, so re-running never overwrites what you edited in the dashboard.
-- Prices are starting points: change them in Admin -> Packages.

insert into public.packages (id, sort, visible, data) values
  ('starter', 0, true, '{"name":"Starter","price":1500,"pages":4,"pageLabel":"4 pages","blurb":"A clean, fast website to get your business online. We keep it updated for you, or add the product dashboard and do it yourself.","features":["Home, Products, About & Contact pages","Customers order straight to your WhatsApp","Mobile-friendly modern design","Contact form & call buttons","Basic Google search set-up","We update it for you: 2 free updates a month for 3 months"],"popular":false}'::jsonb),
  ('business', 1, true, '{"name":"Business & Booking","price":3500,"pages":6,"pageLabel":"6+ pages + booking","blurb":"A full business website with online booking or quote requests and a complete owner dashboard.","features":["Everything in Starter","Online booking calendar or quote basket","Full dashboard: bookings, requests, prices, photos","Gallery, reviews, delivery options & FAQ you can edit","Email & WhatsApp alerts for every new request","Animations & polished finish"],"popular":true}'::jsonb),
  ('custom', 2, true, '{"name":"Professional","price":5500,"pages":null,"priceNote":"from · final price quoted after a free call","pageLabel":"Built around you","blurb":"A complete e-commerce or custom system with its own admin dashboard, built to your exact needs.","features":["Everything in Business & Booking","Full online store: cart, checkout & payments","Custom features built around your business","Multi-role logins & advanced admin dashboard","Reports, exports & order tracking","Quoted after a free call"],"popular":false}'::jsonb)
on conflict (id) do nothing;

insert into public.addons (id, sort, visible, data) values
  ('extra-page', 2, true, '{"name":"Extra page","price":300,"note":"per page","multi":true}'::jsonb),
  ('logo', 3, true, '{"name":"Logo & brand kit","price":600,"note":"once-off","multi":false}'::jsonb),
  ('domain', 4, true, '{"name":"Domain & hosting set-up","price":400,"note":"once-off","multi":false}'::jsonb),
  ('gallery', 5, true, '{"name":"Photo gallery you can edit","price":500,"note":"once-off","multi":false}'::jsonb),
  ('dashboard', 0, true, '{"name":"Product dashboard","price":1000,"note":"once-off","multi":false,"desc":"Manage your own shop. Log in from your phone to add, edit and delete products, change prices and photos, and mark items out of stock. Customers still order on your WhatsApp. Includes up to 30 products."}'::jsonb),
  ('webapp', 1, true, '{"name":"Web App (install on phone)","price":900,"note":"once-off","multi":false,"desc":"Turn your website into an installable app, just like Kwangs Digital. Customers and staff add it to their home screen, it opens full-screen like a real app, and you get a notification with a count when a new booking or message arrives."}'::jsonb),
  ('care', 6, true, '{"name":"Monthly care plan","price":250,"note":"per month","multi":false}'::jsonb)
on conflict (id) do nothing;

insert into public.clients (id, sort, visible, data) values
  ('health-connect', 0, true, '{"name":"Health Connect Clinic","category":"Healthcare","url":"https://healthconnectclinic1.co.za","blurb":"Clinic booking platform with appointment scheduling, email notifications and a full admin dashboard.","tags":["PHP","MySQL","Bootstrap"],"phone":"","email":"","featured":true,"logo":[],"shot":[]}'::jsonb),
  ('letlaka', 1, true, '{"name":"Letlaka Clothing","category":"Fashion & retail","url":"https://letlaka.onrender.com","blurb":"Streetwear storefront: hoodies, tracksuits, tees, knitwear and custom club kit.","tags":["React","Supabase","Tailwind"],"phone":"","email":"","featured":true,"logo":[],"shot":[]}'::jsonb),
  ('bsports', 2, true, '{"name":"BSports","category":"Fashion & retail","url":"https://gbsports.onrender.com","blurb":"Sports apparel catalogue with admin product management, team orders and fitting requests.","tags":["React","Supabase","EmailJS"],"phone":"","email":"","featured":true,"logo":[],"shot":[]}'::jsonb),
  ('artville', 3, true, '{"name":"Artville Inks","category":"Tattoo & beauty","url":"https://artville-inks.onrender.com","blurb":"Tattoo studio website with online booking, gallery and an owner dashboard.","tags":["React","Booking","Dashboard"],"phone":"","email":"","featured":true,"logo":[],"shot":[]}'::jsonb),
  ('bravo-ink', 4, true, '{"name":"Bravo Ink","category":"Tattoo & beauty","url":"https://bravo-ink.onrender.com","blurb":"Custom tattoo studio site: fine line, lettering and cover-ups, with booking and gallery management.","tags":["React","Booking","Cloudinary"],"phone":"071 472 7113","email":"","featured":true,"logo":[],"shot":[]}'::jsonb),
  ('nkati', 5, true, '{"name":"Nkati Beauty Bar","category":"Tattoo & beauty","url":"https://chukssaloonbooking-1.onrender.com","blurb":"Braiding salon: pick a style such as knotless, Fulani or tribal braids and book online.","tags":["React","Booking","Supabase"],"phone":"","email":"","featured":false,"logo":[],"shot":[]}'::jsonb),
  ('missing-piece', 6, true, '{"name":"Missing Piece","category":"Fashion & retail","url":"https://missing-piece-1.onrender.com","blurb":"Streetwear brand: hoodies, tees and caps, with orders placed by direct message.","tags":["React","Tailwind"],"phone":"","email":"","featured":false,"logo":[],"shot":[]}'::jsonb),
  ('nata-sweswi', 7, true, '{"name":"Nata Sweswi Clothing","category":"Fashion & retail","url":"https://nata-sweswi.onrender.com","blurb":"“Arrive in style”: streetwear, kids wear, sets and custom orders.","tags":["React","Tailwind"],"phone":"","email":"","featured":false,"logo":[],"shot":[]}'::jsonb),
  ('original-fits', 8, true, '{"name":"Original Fits","category":"Fashion & retail","url":"https://original-fits.onrender.com","blurb":"Pre-owned designer sneakers, jeans, tees, jackets and bags: “original brands, second time around”.","tags":["React","Tailwind"],"phone":"","email":"","featured":false,"logo":[],"shot":[]}'::jsonb),
  ('chuks-food', 9, true, '{"name":"Chuks Food Booking","category":"Food & hospitality","url":"https://chuksfoodbooking-1.onrender.com","blurb":"Demo: view the menu, book a table or order ahead, with email and WhatsApp confirmations.","tags":["React","Booking","EmailJS"],"phone":"","email":"","featured":false,"logo":[],"shot":[]}'::jsonb),
  ('chuks-music', 10, true, '{"name":"Chuks Music","category":"Platforms & apps","url":"https://music.healthconnectclinic1.co.za","blurb":"Role-based music platform: artists upload, listeners stream, download and share.","tags":["PHP","MySQL","Streaming"],"phone":"","email":"","featured":false,"logo":[],"shot":[]}'::jsonb),
  ('loveconnect', 11, true, '{"name":"LoveConnect","category":"Platforms & apps","url":"https://Loveconnect-node-client.onrender.com","blurb":"Dating platform with swipe discovery, real-time chat, match scoring and an admin dashboard.","tags":["React","Node.js","Socket.io","MySQL"],"phone":"","email":"","featured":true,"logo":[],"shot":[]}'::jsonb)
on conflict (id) do nothing;

insert into public.reviews (id, sort, visible, data) values
  ('r1', 0, true, '{"author":"Thulani Silence Ndlovu","role":"Manager · Health Connect Clinic","rating":5,"text":"Hlulani delivered our system ahead of schedule and exceeded every expectation we had going into the project."}'::jsonb),
  ('r2', 1, true, '{"author":"Akani Nkuna","role":"Manager · Manginet Burial Society","rating":5,"text":"Reliable and professional in handling our burial society system. Everything runs smoothly and the team loves it."}'::jsonb)
on conflict (id) do nothing;

insert into public.team (id, sort, visible, data) values
  ('founder', 0, true, '{"name":"Maluleke Hlulani","role":"Founder & Lead Developer","bio":"BSc Computer Science graduate who designs and builds every Kwangs Digital website and system, from first idea to launch.","photo":[{"src":"/images/chuks.webp"}]}'::jsonb)
on conflict (id) do nothing;

