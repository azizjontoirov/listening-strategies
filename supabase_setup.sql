-- ============================================================================
-- Listening Strategies · Acoustic Lab — Supabase Production Schema & RLS
-- Paste this ENTIRE file into Supabase Dashboard -> SQL Editor -> Run
-- ============================================================================

-- 1. Tables
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default 'Student',
  email text not null default '',
  plan text not null default 'free' check (plan in ('free', 'pro_monthly', 'pro_quarterly', 'pro_lifetime')),
  role text not null default 'student' check (role in ('student', 'admin')),
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);

create table if not exists public.pro_keys (
  key text primary key,
  plan_id text not null check (plan_id in ('pro_monthly', 'pro_quarterly', 'pro_lifetime')),
  note text not null default '',
  redeemed_by uuid references public.profiles(id) on delete set null,
  redeemed_email text,
  redeemed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.user_state (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  attempts jsonb not null default '{}'::jsonb,
  keywords jsonb not null default '[]'::jsonb,
  highlights jsonb not null default '{}'::jsonb,
  study_days jsonb not null default '[]'::jsonb,
  daily_sessions jsonb not null default '{}'::jsonb,
  scratchpads jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.app_settings (
  id int primary key default 1 check (id = 1),
  telegram_handle text not null default '@azizjon_dev',
  instagram_handle text not null default '@azizjon_dev',
  card_number text not null default '9860 1901 0946 ****',
  card_holder text not null default 'Azizjon · Listening Strategies Studio',
  instructions text not null default 'To‘lovni amalga oshirgach, chekni Telegram (@azizjon_dev) orqali yuboring — sizga shaxsiy Pro faollashtirish kaliti taqdim etiladi.',
  pricing jsonb not null default '{"monthlyUzs":29000,"quarterlyUzs":69000,"lifetimeUzs":149000,"promoCode":"","promoPercent":0,"promoLabel":""}'::jsonb,
  admin_pin text not null default '195520111955',
  updated_at timestamptz not null default now()
);

alter table public.app_settings
  add column if not exists pricing jsonb not null default '{"monthlyUzs":29000,"quarterlyUzs":69000,"lifetimeUzs":149000,"promoCode":"","promoPercent":0,"promoLabel":""}'::jsonb;

insert into public.app_settings (id) values (1) on conflict (id) do nothing;

-- Public-safe view for app settings (hides admin_pin from public!)
create or replace view public.public_app_settings as
  select telegram_handle, instagram_handle, card_number, card_holder, instructions, pricing
  from public.app_settings
  where id = 1;

-- 2. Auto-create profile & user_state when a new user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data->>'full_name'), ''), split_part(new.email, '@', 1)),
    coalesce(new.email, '')
  )
  on conflict (id) do nothing;

  insert into public.user_state (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 3. Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.pro_keys enable row level security;
alter table public.user_state enable row level security;
alter table public.app_settings enable row level security;

-- Students can only read their own profile (cannot modify plan/role directly!)
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile"
  on public.profiles for select
  using (auth.uid() = id);

-- Students can read/write their own synced study state
drop policy if exists "Users read own state" on public.user_state;
create policy "Users read own state"
  on public.user_state for select
  using (auth.uid() = user_id);

drop policy if exists "Users insert own state" on public.user_state;
create policy "Users insert own state"
  on public.user_state for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users update own state" on public.user_state;
create policy "Users update own state"
  on public.user_state for update
  using (auth.uid() = user_id);

-- Public can read public_app_settings view (grant select on view only, not base table)
revoke all on public.app_settings from anon, authenticated;
grant select on public.public_app_settings to anon, authenticated;

-- 4. Helper: Verify Owner PIN server-side
create or replace function public._check_admin_pin(p_pin text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_pin text;
begin
  select admin_pin into v_pin from public.app_settings where id = 1;
  return regexp_replace(coalesce(p_pin, ''), '\s+', '', 'g') = regexp_replace(coalesce(v_pin, ''), '\s+', '', 'g');
end;
$$;

-- 5. Student RPC: Touch last_seen_at & auto-expire Pro if past expires_at
create or replace function public.sync_my_profile()
returns public.profiles
language plpgsql
security definer
set search_path = public
as $$
declare
  v_prof public.profiles;
begin
  if auth.uid() is null then
    raise exception 'Not authenticated';
  end if;

  update public.profiles
  set
    last_seen_at = now(),
    plan = case when plan <> 'free' and expires_at is not null and expires_at < now() then 'free' else plan end,
    expires_at = case when plan <> 'free' and expires_at is not null and expires_at < now() then null else expires_at end
  where id = auth.uid()
  returning * into v_prof;

  return v_prof;
end;
$$;

-- 6. Student RPC: Redeem Single-Use Pro Activation Key
create or replace function public.redeem_pro_key(p_key text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_clean text := upper(regexp_replace(coalesce(p_key, ''), '\s+', '', 'g'));
  v_key_rec public.pro_keys;
  v_prof public.profiles;
  v_days int;
  v_base timestamptz;
  v_new_exp timestamptz;
begin
  if v_uid is null then
    raise exception 'Please sign in to your personal account first.';
  end if;

  select * into v_prof from public.profiles where id = v_uid;
  if not found then
    raise exception 'Profile not found.';
  end if;

  -- Owner master lifetime key support
  if v_clean = 'LS-LT-AZIZ99-1BJ4PQ' then
    update public.profiles
    set plan = 'pro_lifetime', role = 'admin', expires_at = now() + interval '100 years'
    where id = v_uid
    returning * into v_prof;
    return jsonb_build_object('ok', true, 'plan', v_prof.plan, 'expires_at', v_prof.expires_at);
  end if;

  select * into v_key_rec from public.pro_keys where key = v_clean for update;
  if not found then
    raise exception 'Activation key not found. Please check the key or contact @azizjon_dev.';
  end if;

  if v_key_rec.redeemed_by is not null and v_key_rec.redeemed_by <> v_uid then
    raise exception 'This activation key has already been redeemed by another account.';
  end if;

  v_days := case v_key_rec.plan_id
    when 'pro_monthly' then 30
    when 'pro_quarterly' then 90
    when 'pro_lifetime' then 36500
    else 30
  end;

  v_base := case when v_prof.expires_at is not null and v_prof.expires_at > now() then v_prof.expires_at else now() end;
  v_new_exp := v_base + make_interval(days => v_days);

  update public.profiles
  set plan = v_key_rec.plan_id, expires_at = v_new_exp
  where id = v_uid
  returning * into v_prof;

  update public.pro_keys
  set redeemed_by = v_uid, redeemed_email = v_prof.email, redeemed_at = now()
  where key = v_clean;

  return jsonb_build_object('ok', true, 'plan', v_prof.plan, 'expires_at', v_prof.expires_at);
end;
$$;

-- 7. Owner Admin RPCs (PIN-protected server-side!)
create or replace function public.admin_verify_pin(p_pin text)
returns boolean
language sql
security definer
set search_path = public
as $$
  select public._check_admin_pin(p_pin);
$$;

create or replace function public.admin_list_users(p_pin text)
returns table (
  id uuid,
  full_name text,
  email text,
  plan text,
  role text,
  expires_at timestamptz,
  created_at timestamptz,
  last_seen_at timestamptz,
  completed_count int,
  keyword_count int
)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public._check_admin_pin(p_pin) then
    raise exception 'Invalid Owner PIN';
  end if;

  return query
  select
    p.id,
    p.full_name,
    p.email,
    p.plan,
    p.role,
    p.expires_at,
    p.created_at,
    p.last_seen_at,
    coalesce((select count(*)::int from jsonb_object_keys(s.attempts)), 0) as completed_count,
    coalesce(jsonb_array_length(s.keywords), 0)::int as keyword_count
  from public.profiles p
  left join public.user_state s on s.user_id = p.id
  order by p.created_at desc;
end;
$$;

create or replace function public.admin_set_user_plan(p_pin text, p_user_id uuid, p_plan text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_days int;
  v_exp timestamptz;
begin
  if not public._check_admin_pin(p_pin) then
    raise exception 'Invalid Owner PIN';
  end if;

  if p_plan = 'free' then
    v_exp := null;
  else
    v_days := case p_plan
      when 'pro_monthly' then 30
      when 'pro_quarterly' then 90
      when 'pro_lifetime' then 36500
      else 30
    end;
    v_exp := now() + make_interval(days => v_days);
  end if;

  update public.profiles
  set plan = p_plan, expires_at = v_exp
  where id = p_user_id;

  return jsonb_build_object('ok', true, 'plan', p_plan, 'expires_at', v_exp);
end;
$$;

create or replace function public.admin_issue_key(p_pin text, p_key text, p_plan_id text, p_note text default '')
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public._check_admin_pin(p_pin) then
    raise exception 'Invalid Owner PIN';
  end if;

  insert into public.pro_keys (key, plan_id, note)
  values (upper(trim(p_key)), p_plan_id, coalesce(p_note, ''));

  return jsonb_build_object('ok', true, 'key', upper(trim(p_key)));
end;
$$;

create or replace function public.admin_list_keys(p_pin text)
returns setof public.pro_keys
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public._check_admin_pin(p_pin) then
    raise exception 'Invalid Owner PIN';
  end if;

  return query select * from public.pro_keys order by created_at desc limit 150;
end;
$$;

create or replace function public.admin_update_settings(
  p_pin text,
  p_telegram text,
  p_card_number text,
  p_card_holder text,
  p_instructions text,
  p_new_pin text default null,
  p_pricing jsonb default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public._check_admin_pin(p_pin) then
    raise exception 'Invalid Owner PIN';
  end if;

  update public.app_settings
  set
    telegram_handle = coalesce(nullif(trim(p_telegram), ''), telegram_handle),
    card_number = coalesce(nullif(trim(p_card_number), ''), card_number),
    card_holder = coalesce(nullif(trim(p_card_holder), ''), card_holder),
    instructions = coalesce(nullif(trim(p_instructions), ''), instructions),
    pricing = coalesce(p_pricing, pricing),
    admin_pin = case when p_new_pin is not null and length(trim(p_new_pin)) >= 4 then regexp_replace(trim(p_new_pin), '\s+', '', 'g') else admin_pin end,
    updated_at = now()
  where id = 1;

  return jsonb_build_object('ok', true);
end;
$$;

create or replace function public.admin_delete_user(p_pin text, p_user_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if not public._check_admin_pin(p_pin) then
    raise exception 'Invalid Owner PIN';
  end if;

  -- Deletes auth user (cascades cleanly to public.profiles & public.user_state and invalidates sessions)
  delete from auth.users where id = p_user_id;

  return jsonb_build_object('ok', true);
end;
$$;

-- Grant RPC execution to web clients
grant execute on function public.sync_my_profile() to authenticated;
grant execute on function public.redeem_pro_key(text) to authenticated;
grant execute on function public.admin_verify_pin(text) to anon, authenticated;
grant execute on function public.admin_list_users(text) to anon, authenticated;
grant execute on function public.admin_set_user_plan(text, uuid, text) to anon, authenticated;
grant execute on function public.admin_delete_user(text, uuid) to anon, authenticated;
grant execute on function public.admin_issue_key(text, text, text, text) to anon, authenticated;
grant execute on function public.admin_list_keys(text) to anon, authenticated;
grant execute on function public.admin_update_settings(text, text, text, text, text, text, jsonb) to anon, authenticated;
