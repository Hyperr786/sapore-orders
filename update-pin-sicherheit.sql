-- ===== Update Dez. 2026: PIN-Sicherheit =====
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
