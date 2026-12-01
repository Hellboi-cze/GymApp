-- GymApp initial schema. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text, goal text default 'Nabírání svalů', body_weight numeric(5,2),
 created_at timestamptz default now()
);
create table if not exists public.workout_plans (
 id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade,
 name text not null, plan_data jsonb not null default '{}'::jsonb, created_at timestamptz default now()
);
create table if not exists public.workout_sessions (
 id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade,
 plan_id uuid references public.workout_plans(id) on delete set null, started_at timestamptz default now(),
 ended_at timestamptz, notes text
);
create table if not exists public.exercise_sets (
 id uuid primary key default gen_random_uuid(), session_id uuid references public.workout_sessions(id) on delete cascade,
 user_id uuid references auth.users(id) on delete cascade, exercise_id text not null,
 set_number int not null, weight_kg numeric(7,2), reps int, rpe numeric(3,1), is_warmup boolean default false
);
create table if not exists public.body_measurements (
 id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade,
 measured_at timestamptz default now(), weight_kg numeric(5,2), waist_cm numeric(5,1), chest_cm numeric(5,1), notes text
);
create table if not exists public.food_products (
 id uuid primary key default gen_random_uuid(), barcode text unique, name text not null,
 brand text, kcal_100g numeric(8,2), protein_100g numeric(8,2), carbs_100g numeric(8,2), fat_100g numeric(8,2),
 source text default 'open_food_facts'
);
create table if not exists public.nutrition_entries (
 id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade,
 product_id uuid references public.food_products(id) on delete set null, eaten_at timestamptz default now(),
 name text not null, amount_g numeric(8,2) default 100, kcal numeric(8,2), protein numeric(8,2), carbs numeric(8,2), fat numeric(8,2)
);
create table if not exists public.coach_recommendations (
 id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade,
 category text, recommendation text not null, metadata jsonb default '{}'::jsonb, created_at timestamptz default now()
);
create table if not exists public.user_settings (
 user_id uuid primary key references auth.users(id) on delete cascade, settings jsonb not null default '{}'::jsonb
);
alter table public.profiles enable row level security;
alter table public.workout_plans enable row level security;
alter table public.workout_sessions enable row level security;
alter table public.exercise_sets enable row level security;
alter table public.body_measurements enable row level security;
alter table public.nutrition_entries enable row level security;
alter table public.coach_recommendations enable row level security;
alter table public.user_settings enable row level security;
do $$ declare t text; begin
 foreach t in array array['profiles','workout_plans','workout_sessions','exercise_sets','body_measurements','nutrition_entries','coach_recommendations','user_settings'] loop
  execute format('drop policy if exists "own rows" on public.%I',t);
  execute format('create policy "own rows" on public.%I for all using (auth.uid() = user_id) with check (auth.uid() = user_id)',t);
 end loop;
end $$;
