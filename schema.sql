-- =====================================================
-- Growth App Store - Supabase schema
-- Paste this entire file into Supabase SQL Editor and run.
-- =====================================================

-- 1. Create the apps table
create table public.apps (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner text default '',
  description text default '',
  url text default '',
  bg_color text not null default '#1A1A1A',
  emoji text not null default '😀',
  position int not null default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 2. Index for fast sorted reads
create index apps_position_idx on public.apps (position);

-- 3. Enable Row Level Security
alter table public.apps enable row level security;

-- 4. Policies: allow public CRUD via anon key
--    This is fine for an internal tool because the URL is private.
--    For stronger security later, switch to Supabase Auth + per-user policies.
create policy "Allow anon read"   on public.apps for select using (true);
create policy "Allow anon insert" on public.apps for insert with check (true);
create policy "Allow anon update" on public.apps for update using (true);
create policy "Allow anon delete" on public.apps for delete using (true);
