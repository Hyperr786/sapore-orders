-- ===== Update Dez. 2026: Stammkunden & Kartenpflege =====
-- In Supabase: SQL Editor → New query → alles einfügen → Run (kann gefahrlos mehrfach laufen)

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
