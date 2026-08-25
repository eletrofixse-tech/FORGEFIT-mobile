-- FORGEFIT 2.3 Stable
-- Execute no SQL Editor do Supabase do projeto FORGEFIT.

create table if not exists public.forgefit_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.forgefit_state enable row level security;

create policy "forgefit_select_own"
on public.forgefit_state for select
using (auth.uid() = user_id);

create policy "forgefit_insert_own"
on public.forgefit_state for insert
with check (auth.uid() = user_id);

create policy "forgefit_update_own"
on public.forgefit_state for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "forgefit_delete_own"
on public.forgefit_state for delete
using (auth.uid() = user_id);

create index if not exists forgefit_state_updated_at_idx on public.forgefit_state(updated_at desc);
