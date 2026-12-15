-- CHUKS DESIGNS — run in Supabase → SQL Editor. Safe to re-run any time.
-- Visitors: read visible packages/add-ons/clients/testimonials, send bookings & messages, see which call slots are taken.
-- Admins only: everything else.

create table if not exists public.admins (email text primary key);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

-- >>> Add the owner, then create the same user under Authentication → Users:
-- insert into public.admins (email) values ('malulekehlulani06@gmail.com') on conflict do nothing;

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
