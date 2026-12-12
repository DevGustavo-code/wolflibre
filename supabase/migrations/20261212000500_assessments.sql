-- RF-018..RF-020 persistence skeleton. PD-009 blocks activation, attempt policy and grading APIs.

create table public.assessments (
  id uuid primary key default gen_random_uuid(),
  course_revision_id uuid not null references public.course_revisions(id) on delete restrict,
  lesson_id uuid references public.lessons(id) on delete restrict,
  title text not null,
  status public.assessment_status not null default 'draft',
  revision_number integer not null default 1,
  passing_score numeric(5,2),
  max_attempts integer,
  is_required boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint assessments_title_length check (char_length(title) between 1 and 160),
  constraint assessments_revision_positive check (revision_number > 0),
  constraint assessments_passing_score_range check (passing_score is null or passing_score between 0 and 100),
  constraint assessments_max_attempts_positive check (max_attempts is null or max_attempts > 0),
  constraint assessments_revision_number_key unique (course_revision_id, id, revision_number)
);

create table public.assessment_questions (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.assessments(id) on delete restrict,
  question_type text not null,
  prompt text not null,
  points numeric(8,2) not null,
  position integer not null,
  feedback text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint assessment_questions_type_check check (question_type in ('single_choice', 'boolean')),
  constraint assessment_questions_prompt_length check (char_length(prompt) between 1 and 5000),
  constraint assessment_questions_points_positive check (points > 0),
  constraint assessment_questions_position_nonnegative check (position >= 0),
  constraint assessment_questions_feedback_length check (feedback is null or char_length(feedback) <= 5000),
  constraint assessment_questions_assessment_position_key unique (assessment_id, position),
  constraint assessment_questions_assessment_id_id_key unique (assessment_id, id)
);

create table public.assessment_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.assessment_questions(id) on delete restrict,
  label text not null,
  position integer not null,
  is_correct boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint assessment_options_label_length check (char_length(label) between 1 and 2000),
  constraint assessment_options_position_nonnegative check (position >= 0),
  constraint assessment_options_question_position_key unique (question_id, position),
  constraint assessment_options_question_id_id_key unique (question_id, id)
);

create table public.assessment_attempts (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.assessments(id) on delete restrict,
  enrollment_id uuid not null references public.enrollments(id) on delete restrict,
  attempt_number integer not null,
  status public.attempt_status not null default 'in_progress',
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  graded_at timestamptz,
  score numeric(5,2),
  passed boolean,
  idempotency_key uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint assessment_attempts_number_positive check (attempt_number > 0),
  constraint assessment_attempts_score_range check (score is null or score between 0 and 100),
  constraint assessment_attempts_submission_consistency check (
    (status = 'in_progress' and submitted_at is null and graded_at is null and score is null and passed is null)
    or (status = 'submitted' and submitted_at is not null and graded_at is null and score is null and passed is null)
    or (status = 'graded' and submitted_at is not null and graded_at is not null and score is not null and passed is not null)
  ),
  constraint assessment_attempts_assessment_enrollment_number_key
    unique (assessment_id, enrollment_id, attempt_number),
  constraint assessment_attempts_idempotency_key unique (enrollment_id, idempotency_key)
);

create table public.assessment_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.assessment_attempts(id) on delete restrict,
  question_id uuid not null references public.assessment_questions(id) on delete restrict,
  selected_option_id uuid not null references public.assessment_options(id) on delete restrict,
  answered_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint assessment_answers_attempt_question_key unique (attempt_id, question_id),
  constraint assessment_answers_question_option_fk
    foreign key (question_id, selected_option_id)
    references public.assessment_options(question_id, id) on delete restrict
);

create index assessments_revision_idx on public.assessments (course_revision_id, status, id);
create index assessment_questions_assessment_idx on public.assessment_questions (assessment_id, position, id);
create index assessment_options_question_idx on public.assessment_options (question_id, position, id);
create index assessment_attempts_enrollment_idx on public.assessment_attempts (enrollment_id, started_at desc, id);
create index assessment_answers_attempt_idx on public.assessment_answers (attempt_id, id);

create or replace function private.validate_assessment_lesson_relationship()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  lesson_revision_id uuid;
begin
  if new.lesson_id is null then
    return new;
  end if;

  select m.course_revision_id into lesson_revision_id
    from public.lessons l
    join public.course_modules m on m.id = l.course_module_id
   where l.id = new.lesson_id;

  if lesson_revision_id is null or lesson_revision_id <> new.course_revision_id then
    raise exception 'assessment lesson does not belong to the course revision'
      using errcode = '23514';
  end if;
  return new;
end;
$$;

revoke all on function private.validate_assessment_lesson_relationship() from public, anon, authenticated;

create trigger assessments_validate_lesson_relationship
before insert or update of course_revision_id, lesson_id on public.assessments
for each row execute function private.validate_assessment_lesson_relationship();

create or replace function private.validate_assessment_attempt_relationship()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  assessment_revision_id uuid;
  enrollment_revision_id uuid;
begin
  select a.course_revision_id into assessment_revision_id
    from public.assessments a where a.id = new.assessment_id;
  select e.course_revision_id into enrollment_revision_id
    from public.enrollments e where e.id = new.enrollment_id;

  if assessment_revision_id is null or enrollment_revision_id is null
     or assessment_revision_id <> enrollment_revision_id then
    raise exception 'assessment does not belong to the enrolled course revision'
      using errcode = '23514';
  end if;
  return new;
end;
$$;

revoke all on function private.validate_assessment_attempt_relationship() from public, anon, authenticated;

create trigger assessment_attempts_validate_relationship
before insert or update of assessment_id, enrollment_id on public.assessment_attempts
for each row execute function private.validate_assessment_attempt_relationship();

create trigger assessments_set_updated_at before update on public.assessments
for each row execute function private.set_updated_at();
create trigger assessment_questions_set_updated_at before update on public.assessment_questions
for each row execute function private.set_updated_at();
create trigger assessment_options_set_updated_at before update on public.assessment_options
for each row execute function private.set_updated_at();
create trigger assessment_attempts_set_updated_at before update on public.assessment_attempts
for each row execute function private.set_updated_at();
create trigger assessment_answers_set_updated_at before update on public.assessment_answers
for each row execute function private.set_updated_at();

comment on table public.assessment_options is
  'is_correct has no client SELECT grant. Grading function is intentionally absent pending PD-009.';

