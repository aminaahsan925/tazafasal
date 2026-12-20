-- TazaFasal database: run this whole file once in Supabase → SQL Editor.
-- Safe to re-run: it drops and recreates the functions and policies, and keeps your data.

-- ───────────────────────── Team (who can open the dashboard) ─────────────────────────
create table if not exists public.team_members (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_team() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.team_members where user_id = auth.uid());
$$;

-- ───────────────────────── Cold rooms ─────────────────────────
create table if not exists public.cold_rooms (
  id                 uuid primary key default gen_random_uuid(),
  name               text not null check (char_length(trim(name)) between 2 and 80),
  kind               text not null default 'partner' check (kind in ('partner', 'solar')),
  mandi              text not null check (char_length(trim(mandi)) between 2 and 80),
  district           text not null check (char_length(trim(district)) between 2 and 80),
  capacity           integer not null check (capacity between 1 and 100000),
  rate_per_crate_day numeric(10,2) not null check (rate_per_crate_day >= 0),
  active             boolean not null default true,
  created_at         timestamptz not null default now()
);

-- ───────────────────────── Mandi prices ─────────────────────────
create table if not exists public.prices (
  id              uuid primary key default gen_random_uuid(),
  crop            text not null check (char_length(trim(crop)) between 2 and 40),
  mandi           text check (mandi is null or char_length(mandi) <= 80),
  price_per_crate numeric(10,2) not null check (price_per_crate > 0 and price_per_crate < 1000000),
  price_date      date not null default current_date,
  created_by      uuid default auth.uid() references auth.users(id) on delete set null,
  created_at      timestamptz not null default now()
);
create index if not exists prices_crop_date on public.prices (lower(crop), price_date desc, created_at desc);

-- ───────────────────────── Bookings ─────────────────────────
create table if not exists public.bookings (
  id          uuid primary key default gen_random_uuid(),
  ref         text not null unique,
  name        text not null check (char_length(name) between 2 and 80),
  phone       text not null check (phone ~ '^92[0-9]{10}$'),
  village     text check (village is null or char_length(village) <= 80),
  district    text check (district is null or char_length(district) <= 80),
  crop        text not null check (char_length(crop) between 2 and 40),
  crates      integer not null check (crates between 1 and 5000),
  days_label  text not null,
  days        integer not null check (days between 1 and 60),
  mandi       text check (mandi is null or char_length(mandi) <= 80),
  notes       text check (notes is null or char_length(notes) <= 1000),
  room_id     uuid references public.cold_rooms(id) on delete set null,
  status      text not null default 'booked' check (status in ('booked', 'waiting', 'stored', 'collected', 'cancelled')),
  drop_price  numeric(10,2),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists bookings_phone_time on public.bookings (phone, created_at desc);
create index if not exists bookings_room_status on public.bookings (room_id, status);
create index if not exists bookings_time on public.bookings (created_at desc);

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists bookings_touch on public.bookings;
create trigger bookings_touch before update on public.bookings
  for each row execute function public.touch_updated_at();

-- ───────────────────────── Cold-store owner leads ─────────────────────────
create table if not exists public.partner_leads (
  id          uuid primary key default gen_random_uuid(),
  store_name  text not null check (char_length(store_name) between 2 and 80),
  owner_name  text not null check (char_length(owner_name) between 2 and 80),
  phone       text not null check (phone ~ '^92[0-9]{10}$'),
  location    text not null check (char_length(location) between 2 and 120),
  free_crates integer check (free_crates is null or free_crates between 1 and 100000),
  rate        numeric(10,2) check (rate is null or rate >= 0),
  created_at  timestamptz not null default now()
);

-- ───────────────────────── Helpers ─────────────────────────
-- 03001234567, +92 300 1234567, 923001234567 → 923001234567 (null if not a Pakistani mobile)
create or replace function public.normalize_pk_phone(p text) returns text
language plpgsql immutable as $$
declare d text := regexp_replace(coalesce(p, ''), '[^0-9]', '', 'g');
begin
  if d ~ '^03[0-9]{9}$' then d := '92' || substr(d, 2);
  elsif d ~ '^3[0-9]{9}$' then d := '92' || d;
  elsif d ~ '^0092[0-9]{10}$' then d := substr(d, 3);
  end if;
  if d ~ '^923[0-9]{9}$' then return d; end if;
  return null;
end $$;

create or replace function public.clean_text(p text, max_len int) returns text
language sql immutable as $$
  select nullif(left(regexp_replace(trim(coalesce(p, '')), '\s+', ' ', 'g'), max_len), '');
$$;

-- ───────────────────────── Public booking endpoint ─────────────────────────
-- The website calls this. It validates everything on the server, limits spam,
-- allots the best cold room with free space, and returns a booking reference.
create or replace function public.create_booking(
  p_name text, p_phone text, p_crop text, p_crates integer, p_days_label text,
  p_village text default null, p_district text default null,
  p_mandi text default null, p_notes text default null
) returns json
language plpgsql security definer set search_path = public as $$
declare
  v_phone text := normalize_pk_phone(p_phone);
  v_name  text := clean_text(p_name, 80);
  v_crop  text := clean_text(p_crop, 40);
  v_dist  text := clean_text(p_district, 80);
  v_mandi text := clean_text(p_mandi, 80);
  v_days  int;
  v_room_id uuid; v_room_name text; v_room_mandi text; v_room_rate numeric;
  v_ref   text;
  v_price numeric;
  v_status text := 'waiting';
begin
  if v_name is null or char_length(v_name) < 2 then raise exception 'Please enter your name.' using errcode = 'P0001'; end if;
  if v_phone is null then raise exception 'Please enter a valid Pakistani mobile number, like 03001234567.' using errcode = 'P0001'; end if;
  if v_crop is null then raise exception 'Please choose your crop.' using errcode = 'P0001'; end if;
  if p_crates is null or p_crates < 1 or p_crates > 5000 then raise exception 'Number of crates must be between 1 and 5000.' using errcode = 'P0001'; end if;

  v_days := case p_days_label
    when '1–3 days' then 3 when '4–7 days' then 7 when '8–14 days' then 14 when '15+ days' then 21
    else null end;
  if v_days is null then raise exception 'Please choose how many days.' using errcode = 'P0001'; end if;

  -- Spam limits: 3 bookings per phone per day, 60 bookings per minute overall.
  if (select count(*) from bookings where phone = v_phone and created_at > now() - interval '24 hours') >= 3 then
    raise exception 'This number already has 3 bookings today. Please call or WhatsApp us to add more.' using errcode = 'P0001';
  end if;
  if (select count(*) from bookings where created_at > now() - interval '1 minute') >= 60 then
    raise exception 'Too many bookings right now. Please try again in a minute.' using errcode = 'P0001';
  end if;

  -- Lock active rooms so two bookings at once can't overfill the same room.
  perform 1 from cold_rooms where active for update;

  select r.id, r.name, r.mandi, r.rate_per_crate_day
    into v_room_id, v_room_name, v_room_mandi, v_room_rate
    from cold_rooms r
    left join (select room_id, sum(crates) used from bookings
               where status in ('booked', 'stored') group by room_id) u on u.room_id = r.id
   where r.active and r.capacity - coalesce(u.used, 0) >= p_crates
   order by (v_dist is not null and lower(r.district) = lower(v_dist)) desc,
            (v_mandi is not null and lower(r.mandi) = lower(v_mandi)) desc,
            r.capacity - coalesce(u.used, 0) desc
   limit 1;

  if v_room_id is not null then v_status := 'booked'; end if;

  select price_per_crate into v_price from prices
   where lower(crop) = lower(v_crop)
   order by price_date desc, created_at desc limit 1;

  loop
    v_ref := 'TF-' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6));
    exit when not exists (select 1 from bookings where ref = v_ref);
  end loop;

  insert into bookings (ref, name, phone, village, district, crop, crates, days_label, days, mandi, notes, room_id, status, drop_price)
  values (v_ref, v_name, v_phone, clean_text(p_village, 80), v_dist, v_crop, p_crates, p_days_label, v_days,
          v_mandi, clean_text(p_notes, 1000), v_room_id, v_status, v_price);

  return json_build_object(
    'ref', v_ref,
    'status', v_status,
    'room', v_room_name,
    'mandi', v_room_mandi,
    'rate', v_room_rate,
    'estimated_cost', v_room_rate * p_crates * v_days,
    'days', v_days
  );
end $$;

-- ───────────────────────── Public cold-store lead endpoint ─────────────────────────
create or replace function public.create_partner_lead(
  p_store_name text, p_owner_name text, p_phone text, p_location text,
  p_free_crates integer default null, p_rate numeric default null
) returns json
language plpgsql security definer set search_path = public as $$
declare v_phone text := normalize_pk_phone(p_phone);
begin
  if clean_text(p_store_name, 80) is null or clean_text(p_owner_name, 80) is null or clean_text(p_location, 120) is null then
    raise exception 'Please fill in the cold store name, your name and the location.' using errcode = 'P0001';
  end if;
  if v_phone is null then raise exception 'Please enter a valid Pakistani mobile number.' using errcode = 'P0001'; end if;
  if (select count(*) from partner_leads where phone = v_phone and created_at > now() - interval '24 hours') >= 2 then
    raise exception 'We already have your details. We will call you soon.' using errcode = 'P0001';
  end if;
  insert into partner_leads (store_name, owner_name, phone, location, free_crates, rate)
  values (clean_text(p_store_name, 80), clean_text(p_owner_name, 80), v_phone, clean_text(p_location, 120),
          case when p_free_crates between 1 and 100000 then p_free_crates end,
          case when p_rate >= 0 then p_rate end);
  return json_build_object('ok', true);
end $$;

-- ───────────────────────── Public summary (no personal data) ─────────────────────────
create or replace function public.public_stats() returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'rooms', (select count(*) from cold_rooms where active),
    'free_crates', (select coalesce(sum(greatest(r.capacity - coalesce(u.used, 0), 0)), 0)
                      from cold_rooms r
                      left join (select room_id, sum(crates) used from bookings where status in ('booked','stored') group by room_id) u
                        on u.room_id = r.id
                     where r.active)
  );
$$;

-- ───────────────────────── Security: row level security ─────────────────────────
alter table public.team_members  enable row level security;
alter table public.cold_rooms    enable row level security;
alter table public.prices        enable row level security;
alter table public.bookings      enable row level security;
alter table public.partner_leads enable row level security;

drop policy if exists "team sees own membership" on public.team_members;
create policy "team sees own membership" on public.team_members for select to authenticated using (user_id = auth.uid());

drop policy if exists "anyone reads prices" on public.prices;
create policy "anyone reads prices" on public.prices for select to anon, authenticated using (true);
drop policy if exists "team writes prices" on public.prices;
create policy "team writes prices" on public.prices for all to authenticated using (is_team()) with check (is_team());

drop policy if exists "team manages rooms" on public.cold_rooms;
create policy "team manages rooms" on public.cold_rooms for all to authenticated using (is_team()) with check (is_team());

drop policy if exists "team manages bookings" on public.bookings;
create policy "team manages bookings" on public.bookings for all to authenticated using (is_team()) with check (is_team());

drop policy if exists "team reads leads" on public.partner_leads;
create policy "team reads leads" on public.partner_leads for select to authenticated using (is_team());
drop policy if exists "team deletes leads" on public.partner_leads;
create policy "team deletes leads" on public.partner_leads for delete to authenticated using (is_team());

-- The public (anon) key can only call the three functions above and read prices.
revoke all on public.team_members, public.cold_rooms, public.bookings, public.partner_leads from anon;
revoke insert, update, delete on public.prices from anon;
grant select on public.prices to anon;
revoke all on function public.create_booking(text,text,text,integer,text,text,text,text,text) from public;
revoke all on function public.create_partner_lead(text,text,text,text,integer,numeric) from public;
revoke all on function public.public_stats() from public;
grant execute on function public.create_booking(text,text,text,integer,text,text,text,text,text) to anon, authenticated;
grant execute on function public.create_partner_lead(text,text,text,text,integer,numeric) to anon, authenticated;
grant execute on function public.public_stats() to anon, authenticated;
grant execute on function public.is_team() to authenticated;

-- ───────────────────────── Live updates for the team dashboard ─────────────────────────
do $$
declare t text;
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    foreach t in array array['bookings', 'cold_rooms', 'prices', 'partner_leads'] loop
      if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = t) then
        execute format('alter publication supabase_realtime add table public.%I', t);
      end if;
    end loop;
  end if;
end $$;
