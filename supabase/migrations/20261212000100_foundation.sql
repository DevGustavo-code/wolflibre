-- Sprint 2: database foundation. No business data or privileged users.

create extension if not exists citext with schema extensions;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to anon, authenticated;

create type public.course_status as enum ('draft', 'published', 'unpublished', 'archived');
create type public.moderation_status as enum ('visible', 'hidden', 'suspended');
create type public.assessment_status as enum ('draft', 'active', 'archived');
create type public.attempt_status as enum ('in_progress', 'submitted', 'graded');
create type public.certification_request_status as enum ('pending', 'approved', 'rejected', 'withdrawn');

comment on type public.course_status is 'RN-032: editorial state, separate from moderation and certification.';
comment on type public.moderation_status is 'Moderation dimension; transitions remain restricted pending Sprint 9.';

create or replace function private.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = statement_timestamp();
  return new;
end;
$$;

revoke all on function private.set_updated_at() from public, anon, authenticated;

