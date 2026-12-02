-- Run once in Supabase SQL Editor. Safe to rerun.
create table if not exists public.chrono_profiles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 data jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 262144),
 revision bigint not null default 0,
 updated_at timestamptz not null default now()
);
alter table public.chrono_profiles enable row level security;
revoke all on public.chrono_profiles from anon, authenticated;
grant select, insert, update on public.chrono_profiles to authenticated;
drop policy if exists chrono_read on public.chrono_profiles;
drop policy if exists chrono_insert on public.chrono_profiles;
drop policy if exists chrono_update on public.chrono_profiles;
create policy chrono_read on public.chrono_profiles for select to authenticated using ((select auth.uid()) = user_id);
create policy chrono_insert on public.chrono_profiles for insert to authenticated with check ((select auth.uid()) = user_id);
create policy chrono_update on public.chrono_profiles for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
