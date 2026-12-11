-- 새 Supabase 프로젝트에서 한 번 실행합니다.
create table public.admin_users (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.admin_users enable row level security;
create policy "admins read own membership" on public.admin_users for select to authenticated using (user_id = auth.uid());
create table public.events (
 id bigint generated always as identity primary key,
 title text not null check (length(trim(title)) > 0),
 brand_name text not null check (length(trim(brand_name)) > 0),
 event_type text not null check (event_type in ('popup','limited_release','other')),
 district text not null check (district in ('강남구','강동구','강북구','강서구','관악구','광진구','구로구','금천구','노원구','도봉구','동대문구','동작구','마포구','서대문구','서초구','성동구','성북구','송파구','양천구','영등포구','용산구','은평구','종로구','중구','중랑구')),
 venue_name text not null check (length(trim(venue_name)) > 0),
 address text not null check (length(trim(address)) > 0),
 start_date date not null, end_date date not null check (end_date >= start_date),
 opening_time time, closing_time time,
 reservation_status text not null check (reservation_status in ('required','not_required','unknown')),
 official_url text not null check (official_url ~* '^https?://[^[:space:]]+$'),
 last_verified_date date not null,
 status text not null default 'active' check (status in ('active','cancelled')),
 description text,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index events_dates_idx on public.events (start_date, end_date);
create index events_district_type_idx on public.events (district, event_type);
create function public.set_updated_at() returns trigger language plpgsql set search_path = '' as $$ begin new.updated_at = now(); return new; end $$;
create trigger events_updated_at before update on public.events for each row execute function public.set_updated_at();
alter table public.events enable row level security;
create policy "public read events" on public.events for select to anon, authenticated using (true);
create policy "admins insert events" on public.events for insert to authenticated with check (exists (select 1 from public.admin_users where user_id = auth.uid()));
create policy "admins update events" on public.events for update to authenticated using (exists (select 1 from public.admin_users where user_id = auth.uid())) with check (exists (select 1 from public.admin_users where user_id = auth.uid()));
grant usage on schema public to anon, authenticated;
grant select on public.events to anon, authenticated;
grant insert, update on public.events to authenticated;
grant select on public.admin_users to authenticated;
grant usage, select on sequence public.events_id_seq to authenticated;
