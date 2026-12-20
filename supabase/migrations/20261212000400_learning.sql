-- RF-009/RF-016; RF-017 completion rules remain outside persistence pending approval.

create table public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete restrict,
  course_id uuid not null references public.courses(id) on delete restrict,
  course_revision_id uuid not null,
  status text not null default 'active',
  enrolled_at timestamptz not null default now(),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint enrollments_user_course_key unique (user_id, course_id),
  constraint enrollments_status_check check (status in ('active', 'completed', 'cancelled')),
  constraint enrollments_completion_consistency check (
    (status = 'completed' and completed_at is not null)
    or (status <> 'completed' and completed_at is null)
  ),
  constraint enrollments_course_revision_fk
    foreign key (course_id, course_revision_id)
    references public.course_revisions(course_id, id) on delete restrict
);

create table public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid not null references public.enrollments(id) on delete restrict,
  lesson_id uuid not null references public.lessons(id) on delete restrict,
  is_completed boolean not null default false,
  completed_at timestamptz,
  confirmed_by text not null default 'user',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint lesson_progress_enrollment_lesson_key unique (enrollment_id, lesson_id),
  constraint lesson_progress_completion_consistency check (
    (is_completed and completed_at is not null)
    or (not is_completed and completed_at is null)
  ),
  constraint lesson_progress_confirmed_by_check check (confirmed_by = 'user')
);

create index enrollments_user_status_idx on public.enrollments (user_id, status, enrolled_at desc, id);
create index enrollments_course_idx on public.enrollments (course_id, enrolled_at desc, id);
create index enrollments_revision_idx on public.enrollments (course_revision_id, id);
create index lesson_progress_enrollment_idx on public.lesson_progress (enrollment_id, updated_at desc, id);
create index lesson_progress_lesson_idx on public.lesson_progress (lesson_id, id);

create or replace function private.validate_lesson_progress_relationship()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  enrollment_revision_id uuid;
  lesson_revision_id uuid;
begin
  select e.course_revision_id
    into enrollment_revision_id
    from public.enrollments e
   where e.id = new.enrollment_id;

  select m.course_revision_id
    into lesson_revision_id
    from public.lessons l
    join public.course_modules m on m.id = l.course_module_id
   where l.id = new.lesson_id;

  if enrollment_revision_id is null or lesson_revision_id is null
     or enrollment_revision_id <> lesson_revision_id then
    raise exception 'lesson does not belong to the enrolled course revision'
      using errcode = '23514';
  end if;

  return new;
end;
$$;

revoke all on function private.validate_lesson_progress_relationship() from public, anon, authenticated;

create trigger lesson_progress_validate_relationship
before insert or update of enrollment_id, lesson_id on public.lesson_progress
for each row execute function private.validate_lesson_progress_relationship();

create trigger enrollments_set_updated_at before update on public.enrollments
for each row execute function private.set_updated_at();
create trigger lesson_progress_set_updated_at before update on public.lesson_progress
for each row execute function private.set_updated_at();

comment on table public.lesson_progress is
  'RF-016 persistence only. Course completion and approval are not client-controlled and remain unimplemented.';

