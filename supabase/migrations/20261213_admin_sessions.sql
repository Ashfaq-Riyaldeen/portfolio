-- Apply before deploying the new admin code. Existing sessions must sign in again.
begin;
create table if not exists public.admin_sessions (
 session_id uuid primary key references auth.sessions(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 proof_hash text not null check(length(proof_hash)=64),
 last_activity_at timestamptz not null default now()
);
alter table public.admin_sessions enable row level security;
revoke all on public.admin_sessions from public,anon,authenticated;
grant select,insert,update,delete on public.admin_sessions to service_role;
create schema if not exists portfolio_maintenance;
revoke all on schema portfolio_maintenance from public,anon,authenticated;
create or replace function portfolio_maintenance.active_admin_session() returns boolean
language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.admin_sessions a join auth.sessions s on s.id=a.session_id and s.user_id=a.user_id
 where a.user_id=auth.uid() and a.session_id::text=auth.jwt()->>'session_id'
 and a.last_activity_at>now()-interval '15 minutes');
$$;
grant usage on schema portfolio_maintenance to authenticated;
revoke all on function portfolio_maintenance.active_admin_session() from public,anon;
grant execute on function portfolio_maintenance.active_admin_session() to authenticated;
do $$ declare t text; begin
 foreach t in array array['profile','site_settings','sections','stats','education','skill_categories','projects','open_source_projects','blog_posts','publications','experience','certifications','achievements','coding_profiles','testimonials','volunteering','gallery','languages','services','faqs','messages'] loop
 execute format('drop policy if exists "Active admin session required" on public.%I',t);
 execute format('create policy "Active admin session required" on public.%I as restrictive for all to authenticated using ((select portfolio_maintenance.active_admin_session())) with check ((select portfolio_maintenance.active_admin_session()))',t);
 end loop;
end $$;
drop policy if exists "Active admin session required" on storage.objects;
create policy "Active admin session required" on storage.objects as restrictive for all to authenticated using ((select portfolio_maintenance.active_admin_session())) with check ((select portfolio_maintenance.active_admin_session()));
commit;
