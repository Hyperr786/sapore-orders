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
grant select, insert, update, delete on public.orders to authenticated;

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
