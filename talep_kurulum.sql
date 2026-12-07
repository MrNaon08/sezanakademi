-- Sezan Akademi: Talep (ticket) sistemi kurulumu
-- Supabase > SQL Editor'a yapıştırıp bir kez çalıştırın.

create table if not exists public.tickets(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  user_name text,
  grade text,
  kategori text,
  konu text not null,
  durum text not null default 'acik' check (durum in ('acik','cevaplandi','kapali')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ticket_mesajlari(
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.tickets(id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  user_name text,
  yetkili boolean not null default false,
  mesaj text not null check (char_length(mesaj) between 1 and 2000),
  created_at timestamptz not null default now()
);
create index if not exists ticket_mesajlari_ticket_idx on public.ticket_mesajlari(ticket_id, created_at);
create index if not exists tickets_user_idx on public.tickets(user_id, updated_at desc);

-- Talepleri kim cevaplayabilir?
--  * özel yöneticiler (is_special)
--  * rolünde 'ticket' veya herhangi bir 'adm_' yetkisi olanlar
--  * Hesaplar'da "Talepleri cevaplayabilsin" işaretlenenler (app_settings.user_limits)
--  * Güvenlik panelinde yetkisi alınanlar HARİÇ
create or replace function public.sz_ticket_yetkili() returns boolean
language sql stable security definer set search_path = public as $$
  select
    not coalesce((select (value->'yetkisiz') ? auth.uid()::text from app_settings where key = 'guvenlik'), false)
    and (
      exists (
        select 1 from profiles p left join roles r on r.name = p.role
        where p.id = auth.uid()
          and (coalesce(p.is_special, false)
               or r.perms::text ~ '(^|[^a-z_])(ticket|adm_[a-z_]+)([^a-z_]|$)')
      )
      or coalesce((select (value->(auth.uid()::text)->>'ticket')::boolean
                   from app_settings where key = 'user_limits'), false)
    );
$$;
grant execute on function public.sz_ticket_yetkili() to authenticated;

alter table public.tickets enable row level security;
alter table public.ticket_mesajlari enable row level security;

drop policy if exists tk_select on public.tickets;
drop policy if exists tk_insert on public.tickets;
drop policy if exists tk_update on public.tickets;
drop policy if exists tk_delete on public.tickets;
create policy tk_select on public.tickets for select to authenticated
  using (user_id = auth.uid() or public.sz_ticket_yetkili());
create policy tk_insert on public.tickets for insert to authenticated
  with check (user_id = auth.uid());
create policy tk_update on public.tickets for update to authenticated
  using (user_id = auth.uid() or public.sz_ticket_yetkili())
  with check (user_id = auth.uid() or public.sz_ticket_yetkili());
create policy tk_delete on public.tickets for delete to authenticated
  using (public.sz_ticket_yetkili());

drop policy if exists tm_select on public.ticket_mesajlari;
drop policy if exists tm_insert on public.ticket_mesajlari;
drop policy if exists tm_delete on public.ticket_mesajlari;
create policy tm_select on public.ticket_mesajlari for select to authenticated
  using (exists (select 1 from public.tickets t where t.id = ticket_id
                 and (t.user_id = auth.uid() or public.sz_ticket_yetkili())));
create policy tm_insert on public.ticket_mesajlari for insert to authenticated
  with check (
    user_id = auth.uid()
    and (yetkili = false or public.sz_ticket_yetkili())
    and exists (select 1 from public.tickets t where t.id = ticket_id
                and (t.user_id = auth.uid() or public.sz_ticket_yetkili()))
  );
create policy tm_delete on public.ticket_mesajlari for delete to authenticated
  using (public.sz_ticket_yetkili());
