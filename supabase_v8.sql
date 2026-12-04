-- УСТАРЕЛО: вся схема теперь в одном месте, MironHub/supabase/migrations (применяется workflow Database). Этот файл оставлен для истории.
-- PhoneLogy v8 online: run once in Supabase → SQL Editor → New query → Run (after supabase.sql)
create table if not exists friends (user_id uuid references auth.users on delete cascade default auth.uid(), friend_id uuid references auth.users on delete cascade, created_at timestamptz default now(), primary key (user_id, friend_id));
create table if not exists clans (id text primary key check (id ~ '^[A-ZА-Я0-9]{2,5}$'), name text not null check (char_length(name) between 1 and 24), owner uuid references auth.users on delete cascade default auth.uid(), created_at timestamptz default now());
create table if not exists clan_members (user_id uuid primary key references auth.users on delete cascade default auth.uid(), clan_id text references clans on delete cascade, joined_at timestamptz default now());
create table if not exists mods (id bigint generated always as identity primary key, author uuid references auth.users on delete cascade default auth.uid(), author_name text, name text not null check (char_length(name) between 1 and 40), data jsonb not null check (pg_column_size(data) < 200000), created_at timestamptz default now());
create table if not exists saves (user_id uuid primary key references auth.users on delete cascade default auth.uid(), code text unique not null check (code ~ '^[A-Z0-9]{6}$'), data jsonb not null check (pg_column_size(data) < 3000000), updated_at timestamptz default now());
create table if not exists daily (day date not null, user_id uuid references auth.users on delete cascade default auth.uid(), name text not null, score int not null check (score between 50 and 36000), primary key (day, user_id));
create table if not exists global_ev (week int not null, user_id uuid references auth.users on delete cascade default auth.uid(), amount int not null check (amount between 0 and 500), primary key (week, user_id));
create table if not exists bugs (id bigint generated always as identity primary key, user_id uuid default auth.uid(), msg text not null check (char_length(msg) between 5 and 1000), info jsonb, created_at timestamptz default now());
create table if not exists events (id bigint generated always as identity primary key, user_id uuid default auth.uid(), kind text not null, data jsonb, created_at timestamptz default now());
create table if not exists reviews (id bigint generated always as identity primary key, user_id uuid references auth.users on delete cascade default auth.uid(), name text not null, stars int not null check (stars between 1 and 5), msg text check (char_length(msg) <= 500), created_at timestamptz default now());
alter table friends enable row level security; alter table clans enable row level security; alter table clan_members enable row level security; alter table mods enable row level security;
alter table saves enable row level security; alter table daily enable row level security; alter table global_ev enable row level security; alter table bugs enable row level security; alter table events enable row level security; alter table reviews enable row level security;
create policy "own friends" on friends for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "read clans" on clans for select using (true);
create policy "make clan" on clans for insert with check (auth.uid() = owner);
create policy "owner clan" on clans for delete using (auth.uid() = owner);
create policy "read members" on clan_members for select using (true);
create policy "own membership" on clan_members for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "read mods" on mods for select using (true);
create policy "share mod" on mods for insert with check (auth.uid() = author);
create policy "delete own mod" on mods for delete using (auth.uid() = author);
create policy "own save" on saves for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "read daily" on daily for select using (true);
create policy "own daily" on daily for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "read global" on global_ev for select using (true);
create policy "own global" on global_ev for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "send bug" on bugs for insert with check (auth.uid() = user_id);
create policy "send event" on events for insert with check (auth.uid() = user_id);
create policy "read reviews" on reviews for select using (true);
create policy "write review" on reviews for insert with check (auth.uid() = user_id);
-- load a save by its transfer code (does not expose other saves)
create or replace function load_save(c text) returns jsonb language sql security definer set search_path = public as $$ select data from saves where code = upper(c) limit 1 $$;
grant execute on function load_save(text) to anon, authenticated;
-- anti-cheat: impossible numbers are rejected by the server
alter table profiles drop constraint if exists sane_numbers;
alter table profiles add constraint sane_numbers check (earned <= greatest(day, 1)::bigint * 20000 and fixed <= greatest(day, 1) * 60 and level <= 200) not valid;
