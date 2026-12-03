-- Ambition / Brickwork Global Schema (Run in Supabase SQL Editor)

create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  display_name text,
  is_pro boolean default false,
  pro_plan text,
  streak_freezes int default 2,
  house_theme text default 'clay',
  daily_goal_seconds int default 7200,
  room_state jsonb default '{"lampOn":true,"rainWindow":false,"placements":{}}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists public.tasks (
  id text primary key,
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  category text not null,
  planned_duration int not null,
  repeat_type text default 'once',
  created_at timestamptz default now()
);

create table if not exists public.focus_sessions (
  id text primary key,
  user_id uuid references auth.users on delete cascade not null,
  task_id text,
  title text not null,
  category text not null,
  planned_duration int not null,
  actual_duration int not null,
  status text not null check (status in ('completed', 'cracked', 'cancelled')),
  tier text,
  note text,
  completed_at timestamptz default now()
);

create table if not exists public.instapay_requests (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  reference_number text not null,
  plan text default 'pro_monthly',
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz default now()
);

create table if not exists public.license_keys (
  key text primary key,
  plan text default 'pro_lifetime',
  redeemed_by uuid references auth.users on delete set null,
  redeemed_at timestamptz
);

alter table public.profiles enable row level security;
alter table public.tasks enable row level security;
alter table public.focus_sessions enable row level security;
alter table public.instapay_requests enable row level security;

create policy "Users manage own profile" on public.profiles for all using (auth.uid() = id);
create policy "Users manage own tasks" on public.tasks for all using (auth.uid() = user_id);
create policy "Users manage own sessions" on public.focus_sessions for all using (auth.uid() = user_id);
create policy "Users insert own instapay requests" on public.instapay_requests for insert with check (auth.uid() = user_id);
create policy "Users view own instapay requests" on public.instapay_requests for select using (auth.uid() = user_id);
