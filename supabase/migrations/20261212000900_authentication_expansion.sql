-- Approved PD-001..PD-004: private registration data and initials-only avatars.

create table public.user_private_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint user_private_profiles_full_name_length check (
    full_name is null or char_length(full_name) between 2 and 160
  ),
  constraint user_private_profiles_phone_format check (
    phone is null or phone ~ '^\+[1-9][0-9]{7,14}$'
  )
);

comment on table public.user_private_profiles is
  'Private contact data. Never expose through public profile queries; phone is not an authentication identifier.';

insert into public.user_private_profiles (user_id)
select id from auth.users
on conflict (user_id) do nothing;

create or replace function private.handle_new_user_private_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  submitted_full_name text := nullif(btrim(new.raw_user_meta_data ->> 'full_name'), '');
  submitted_phone text := nullif(btrim(new.raw_user_meta_data ->> 'phone'), '');
begin
  insert into public.user_private_profiles (user_id, full_name, phone)
  values (new.id, submitted_full_name, submitted_phone);
  return new;
end;
$$;

revoke all on function private.handle_new_user_private_profile() from public, anon, authenticated;

create trigger on_auth_user_private_profile_created
after insert on auth.users
for each row execute function private.handle_new_user_private_profile();

create trigger user_private_profiles_set_updated_at
before update on public.user_private_profiles
for each row execute function private.set_updated_at();

alter table public.user_private_profiles enable row level security;
alter table public.user_private_profiles force row level security;

create policy user_private_profiles_select_self on public.user_private_profiles for select
  using (user_id = auth.uid());
create policy user_private_profiles_update_self on public.user_private_profiles for update
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select (user_id, full_name, phone, created_at, updated_at)
  on public.user_private_profiles to authenticated;
grant update (full_name, phone) on public.user_private_profiles to authenticated;

-- PD-004: the retained URL column is reserved for a future migration. MVP clients
-- cannot read or write it; initials are rendered locally from display_name.
revoke select (avatar_url) on public.profiles from anon, authenticated;
revoke update (avatar_url) on public.profiles from authenticated;
