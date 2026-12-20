-- RF-004/RF-005; RN-006..RN-010; CA-004/CA-005.

create table public.profiles (
  user_id uuid primary key references auth.users(id) on delete restrict,
  username extensions.citext,
  display_name text,
  avatar_url text,
  bio text,
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  constraint profiles_username_format check (
    username is null or username::text ~ '^[a-z0-9][a-z0-9_-]{2,31}$'
  ),
  constraint profiles_display_name_length check (
    display_name is null or char_length(display_name) between 1 and 80
  ),
  constraint profiles_bio_length check (bio is null or char_length(bio) <= 500),
  constraint profiles_avatar_https check (avatar_url is null or avatar_url ~ '^https://')
);

create unique index profiles_username_key
  on public.profiles (lower(username::text))
  where username is not null and deleted_at is null;

create table public.user_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  locale text not null default 'pt-BR',
  theme text not null default 'system',
  privacy jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint user_settings_locale_format check (locale ~ '^[a-z]{2}(-[A-Z]{2})?$'),
  constraint user_settings_theme_check check (theme in ('light', 'dark', 'system')),
  constraint user_settings_privacy_object check (jsonb_typeof(privacy) = 'object')
);

create table public.consent_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete restrict,
  purpose text not null,
  document_version text not null,
  action text not null,
  occurred_at timestamptz not null default now(),
  metadata jsonb not null default '{}'::jsonb,
  constraint consent_records_purpose_length check (char_length(purpose) between 1 and 80),
  constraint consent_records_version_length check (char_length(document_version) between 1 and 40),
  constraint consent_records_action_check check (action in ('accepted', 'withdrawn')),
  constraint consent_records_metadata_object check (jsonb_typeof(metadata) = 'object')
);

create index consent_records_user_purpose_occurred_idx
  on public.consent_records (user_id, purpose, occurred_at desc);

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function private.set_updated_at();

create trigger user_settings_set_updated_at
before update on public.user_settings
for each row execute function private.set_updated_at();

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- User-controlled Auth metadata is intentionally ignored. A failure aborts signup.
  insert into public.profiles (user_id) values (new.id);
  insert into public.user_settings (user_id) values (new.id);
  return new;
end;
$$;

revoke all on function private.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function private.handle_new_user();

comment on function private.handle_new_user() is
  'Creates only least-privilege profile/settings rows. It grants no permissions and trusts no user metadata.';

