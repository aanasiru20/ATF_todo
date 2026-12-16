-- Run this once in the Supabase SQL editor for your project.

create table if not exists public.lists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  list_id uuid not null references public.lists(id) on delete cascade,
  text text not null,
  done boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.lists enable row level security;
alter table public.items enable row level security;

-- Lists: a user can only see/change their own lists.
create policy "lists_select_own" on public.lists
  for select using (auth.uid() = user_id);

create policy "lists_insert_own" on public.lists
  for insert with check (auth.uid() = user_id);

create policy "lists_update_own" on public.lists
  for update using (auth.uid() = user_id);

create policy "lists_delete_own" on public.lists
  for delete using (auth.uid() = user_id);

-- Items: ownership is derived through the parent list, since items have no
-- user_id of their own. This is what stops a user from reading or writing
-- another user's items even by guessing a list_id/item_id directly.
create policy "items_select_via_list" on public.items
  for select using (
    exists (
      select 1 from public.lists
      where lists.id = items.list_id and lists.user_id = auth.uid()
    )
  );

create policy "items_insert_via_list" on public.items
  for insert with check (
    exists (
      select 1 from public.lists
      where lists.id = items.list_id and lists.user_id = auth.uid()
    )
  );

create policy "items_update_via_list" on public.items
  for update using (
    exists (
      select 1 from public.lists
      where lists.id = items.list_id and lists.user_id = auth.uid()
    )
  );

create policy "items_delete_via_list" on public.items
  for delete using (
    exists (
      select 1 from public.lists
      where lists.id = items.list_id and lists.user_id = auth.uid()
    )
  );
