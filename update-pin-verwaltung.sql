-- ===== Update Dez. 2026: PIN-Verwaltung =====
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
