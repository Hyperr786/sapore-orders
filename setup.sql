-- ===== Sapore Italiano Orders – Datenbank einrichten =====
-- In Supabase: links "SQL Editor" → "New query" → alles einfügen → "Run"

create table if not exists public.orders (
  id uuid primary key,
  day text not null,                 -- z. B. 2026-12-06
  data jsonb not null,               -- die komplette Bestellung
  created_at timestamptz not null default now()
);
create index if not exists orders_day_idx on public.orders (day);

-- Zugriff über die API nur für angemeldete Geräte
revoke all on public.orders from anon;
grant usage on schema public to authenticated;
grant select, insert, update on public.orders to authenticated;

-- Nur angemeldete Restaurant-Geräte dürfen lesen/schreiben
alter table public.orders enable row level security;
drop policy if exists "restaurant devices" on public.orders;
create policy "restaurant devices" on public.orders
  for all to authenticated using (true) with check (true);

-- Status-Änderungen werden zusammengeführt statt überschrieben
create or replace function public.patch_order(oid uuid, patch jsonb)
returns void language sql security invoker as $$
  update public.orders set data = data || patch where id = oid;
$$;
grant execute on function public.patch_order(uuid, jsonb) to authenticated;

-- Fortlaufende Bestellnummer pro Tag (auch wenn zwei Kellner gleichzeitig senden)
create or replace function public.order_no() returns trigger language plpgsql as $$
declare n int;
begin
  perform pg_advisory_xact_lock(hashtext(new.day));
  select coalesce(max((data->>'no')::int), 0) + 1 into n from public.orders where day = new.day;
  new.data := jsonb_set(new.data, '{no}', to_jsonb(n));
  return new;
end $$;
drop trigger if exists orders_no on public.orders;
create trigger orders_no before insert on public.orders for each row execute function public.order_no();

-- Live-Updates (Küche sieht neue Bestellungen sofort)
do $$ begin
  alter publication supabase_realtime add table public.orders;
exception when duplicate_object then null; end $$;

-- ===== Stammdaten: Stammkunden & Kartenänderungen (seit Dez. 2026) =====
-- Getrennt von den Tagesbestellungen: "Tag abschließen" löscht nur public.orders.
create table if not exists public.app_data (
  id text primary key,               -- z. B. cust-… (Stammkunde) oder menu (Kartenänderungen)
  kind text not null,                -- 'customer' | 'menu'
  data jsonb not null,
  updated_at timestamptz not null default now()
);
revoke all on public.app_data from anon;
grant select, insert, update, delete on public.app_data to authenticated;
alter table public.app_data enable row level security;
drop policy if exists "restaurant devices" on public.app_data;
create policy "restaurant devices" on public.app_data
  for all to authenticated using (true) with check (true);
do $$ begin
  alter publication supabase_realtime add table public.app_data;
exception when duplicate_object then null; end $$;

-- PINs liegen nicht mehr in config.js, sondern nur noch verschlüsselt (bcrypt) hier in der Datenbank.
-- Kein Gerät kann die PINs lesen; geprüft wird nur über die Funktionen unten.
-- "Tag abschließen" (Löschen) geht nur noch mit richtiger Chef-PIN – direkt löschen ist gesperrt.
-- In Supabase: SQL Editor → New query → alles einfügen → Run (kann gefahrlos mehrfach laufen).

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.staff_pins (
  role text not null check (role in ('waiter','kitchen','chef')),
  name text not null default '',
  pin_hash text not null,
  changed boolean not null default false,       -- false = noch die alte, öffentlich bekannte PIN
  updated_at timestamptz not null default now(),
  primary key (role, name)
);
revoke all on public.staff_pins from anon, authenticated;
alter table public.staff_pins enable row level security;   -- keine Policy = kein direkter Zugriff

create table if not exists public.pin_attempts (
  id bigserial primary key, role text not null, name text not null, success boolean not null,
  at timestamptz not null default now()
);
revoke all on public.pin_attempts from anon, authenticated;
alter table public.pin_attempts enable row level security;

-- Startwerte = die bisherigen (öffentlich gewordenen) PINs. Danach in der App unter Chef → 🔒 PINs ändern!
insert into public.staff_pins(role,name,pin_hash) values
  ('waiter','Sahil', extensions.crypt('1111', extensions.gen_salt('bf'))),
  ('waiter','Saiem', extensions.crypt('2222', extensions.gen_salt('bf'))),
  ('waiter','Samil', extensions.crypt('3333', extensions.gen_salt('bf'))),
  ('waiter','Salome',extensions.crypt('4444', extensions.gen_salt('bf'))),
  ('kitchen','',     extensions.crypt('0000', extensions.gen_salt('bf'))),
  ('chef','',        extensions.crypt('9999', extensions.gen_salt('bf')))
on conflict (role,name) do nothing;

-- PIN prüfen (mit Sperre: 5 Fehlversuche in 5 Minuten → 5 Minuten warten)
create or replace function public.check_pin(p_role text, p_name text, p_pin text)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare v_hash text; v_fails int; v_ok boolean; v_name text := coalesce(p_name,'');
begin
  if p_role <> 'waiter' then v_name := ''; end if;
  select count(*) into v_fails from public.pin_attempts a
    where a.role = p_role and a.name = v_name and not a.success and a.at > now() - interval '5 minutes';
  if v_fails >= 5 then raise exception 'ZU_VIELE_VERSUCHE'; end if;
  select s.pin_hash into v_hash from public.staff_pins s where s.role = p_role and s.name = v_name;
  v_ok := v_hash is not null and v_hash = extensions.crypt(coalesce(p_pin,''), v_hash);
  insert into public.pin_attempts(role,name,success) values (p_role, v_name, v_ok);
  delete from public.pin_attempts where at < now() - interval '1 day';
  return v_ok;
end $$;

-- Welche PINs sind noch die alten? (zeigt nur Namen + ja/nein, keine PINs)
create or replace function public.pins_status()
returns table(role text, name text, changed boolean) language sql security definer set search_path = public as $$
  select s.role, s.name, s.changed from public.staff_pins s order by s.role, s.name;
$$;

-- PIN ändern – nur mit richtiger Chef-PIN
create or replace function public.set_pin(p_chef_pin text, p_role text, p_name text, p_new_pin text)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare v_name text := case when p_role = 'waiter' then coalesce(p_name,'') else '' end;
begin
  -- falsche Chef-PIN: false zurückgeben (keine Exception), damit der Fehlversuch gezählt bleibt
  if not public.check_pin('chef','',p_chef_pin) then return false; end if;
  if p_new_pin !~ '^[0-9]{4}$' then raise exception 'PIN_FORMAT'; end if;
  insert into public.staff_pins(role,name,pin_hash,changed,updated_at)
    values (p_role, v_name, extensions.crypt(p_new_pin, extensions.gen_salt('bf')), true, now())
  on conflict (role,name) do update set pin_hash = excluded.pin_hash, changed = true, updated_at = now();
  return true;
end $$;

-- Tag abschließen – nur mit richtiger Chef-PIN
create or replace function public.close_day(p_day text, p_chef_pin text)
returns integer language plpgsql security definer set search_path = public, extensions as $$
declare v_n int;
begin
  if not public.check_pin('chef','',p_chef_pin) then return -1; end if;   -- -1 = Chef-PIN falsch (Fehlversuch bleibt gezählt)
  delete from public.orders where day = p_day;
  get diagnostics v_n = row_count;
  return v_n;
end $$;

revoke all on function public.check_pin(text,text,text) from public, anon;
revoke all on function public.pins_status() from public, anon;
revoke all on function public.set_pin(text,text,text,text) from public, anon;
revoke all on function public.close_day(text,text) from public, anon;
grant execute on function public.check_pin(text,text,text) to authenticated;
grant execute on function public.pins_status() to authenticated;
grant execute on function public.set_pin(text,text,text,text) to authenticated;
grant execute on function public.close_day(text,text) to authenticated;

-- Direktes Löschen von Bestellungen ist für Geräte gesperrt (nur noch über close_day)
revoke delete on public.orders from authenticated;

-- Der Chef sieht die aktuelle PIN jedes Benutzers und kann sie ändern; jeder Benutzer kann seine eigene PIN ändern.
-- Die PINs bleiben für Geräte unlesbar – sichtbar nur über list_pins() mit richtiger Chef-PIN.
-- Kann gefahrlos mehrfach laufen.

alter table public.staff_pins add column if not exists pin_plain text;
update public.staff_pins set pin_plain = case
    when role='waiter' and name='Sahil'  then '1111'
    when role='waiter' and name='Saiem'  then '2222'
    when role='waiter' and name='Samil'  then '3333'
    when role='waiter' and name='Salome' then '4444'
    when role='kitchen' then '0000'
    when role='chef'    then '9999' end
  where pin_plain is null and changed = false;

-- Chef ändert/vergibt eine PIN (speichert verschlüsselt zum Prüfen + lesbar für die Chef-Ansicht)
create or replace function public.set_pin(p_chef_pin text, p_role text, p_name text, p_new_pin text)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare v_name text := case when p_role = 'waiter' then coalesce(p_name,'') else '' end;
begin
  if not public.check_pin('chef','',p_chef_pin) then return false; end if;
  if p_new_pin !~ '^[0-9]{4}$' then raise exception 'PIN_FORMAT'; end if;
  insert into public.staff_pins(role,name,pin_hash,pin_plain,changed,updated_at)
    values (p_role, v_name, extensions.crypt(p_new_pin, extensions.gen_salt('bf')), p_new_pin, true, now())
  on conflict (role,name) do update set pin_hash = excluded.pin_hash, pin_plain = excluded.pin_plain, changed = true, updated_at = now();
  return true;
end $$;

-- Benutzer ändert seine eigene PIN (alte PIN nötig, Fehlversuche zählen)
create or replace function public.change_own_pin(p_role text, p_name text, p_old_pin text, p_new_pin text)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare v_name text := case when p_role = 'waiter' then coalesce(p_name,'') else '' end;
begin
  if not public.check_pin(p_role, v_name, p_old_pin) then return false; end if;
  if p_new_pin !~ '^[0-9]{4}$' then raise exception 'PIN_FORMAT'; end if;
  update public.staff_pins set pin_hash = extensions.crypt(p_new_pin, extensions.gen_salt('bf')), pin_plain = p_new_pin, changed = true, updated_at = now()
    where role = p_role and name = v_name;
  return found;
end $$;

-- Chef-Ansicht: alle aktuellen PINs (nur mit richtiger Chef-PIN; sonst leere Liste)
create or replace function public.list_pins(p_chef_pin text)
returns table(role text, name text, pin text, changed boolean, updated_at timestamptz)
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public.check_pin('chef','',p_chef_pin) then return; end if;
  return query select s.role, s.name, s.pin_plain, s.changed, s.updated_at from public.staff_pins s order by s.role desc, s.name;
end $$;

revoke all on function public.change_own_pin(text,text,text,text) from public, anon;
revoke all on function public.list_pins(text) from public, anon;
grant execute on function public.change_own_pin(text,text,text,text) to authenticated;
grant execute on function public.list_pins(text) to authenticated;
