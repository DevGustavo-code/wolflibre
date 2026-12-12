-- RNF-001..RNF-003; authorization is denied by default and independent from the UI.

create or replace function private.is_course_owner(target_course_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.courses c
    where c.id = target_course_id and c.owner_id = auth.uid()
  );
$$;

create or replace function private.can_read_course(target_course_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.courses c
    where c.id = target_course_id
      and (
        c.owner_id = auth.uid()
        or (c.status = 'published' and c.moderation_status = 'visible')
      )
  );
$$;

create or replace function private.can_edit_draft_course(target_course_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.courses c
    where c.id = target_course_id
      and c.owner_id = auth.uid()
      and c.status = 'draft'
      and c.current_revision_id is null
  );
$$;

create or replace function private.can_read_revision(target_revision_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.course_revisions r
    join public.courses c on c.id = r.course_id
    where r.id = target_revision_id
      and (
        c.owner_id = auth.uid()
        or (
          c.status = 'published'
          and c.moderation_status = 'visible'
          and c.current_revision_id = r.id
        )
      )
  );
$$;

create or replace function private.can_edit_revision(target_revision_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.course_revisions r
    join public.courses c on c.id = r.course_id
    where r.id = target_revision_id
      and c.owner_id = auth.uid()
      and c.status = 'draft'
      and c.current_revision_id is null
      and r.activated_at is null
  );
$$;

create or replace function private.can_read_module(target_module_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.course_modules m
    where m.id = target_module_id and private.can_read_revision(m.course_revision_id)
  );
$$;

create or replace function private.can_edit_module(target_module_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.course_modules m
    where m.id = target_module_id and private.can_edit_revision(m.course_revision_id)
  );
$$;

create or replace function private.can_read_lesson(target_lesson_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.lessons l
    join public.course_modules m on m.id = l.course_module_id
    where l.id = target_lesson_id and private.can_read_revision(m.course_revision_id)
  );
$$;

create or replace function private.can_edit_lesson(target_lesson_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.lessons l
    join public.course_modules m on m.id = l.course_module_id
    where l.id = target_lesson_id and private.can_edit_revision(m.course_revision_id)
  );
$$;

create or replace function private.is_enrollment_owner(target_enrollment_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.enrollments e
    where e.id = target_enrollment_id and e.user_id = auth.uid()
  );
$$;

create or replace function private.can_read_assessment(target_assessment_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.assessments a
    join public.course_revisions r on r.id = a.course_revision_id
    join public.courses c on c.id = r.course_id
    where a.id = target_assessment_id
      and (
        c.owner_id = auth.uid()
        or (
          a.status = 'active'
          and exists (
            select 1 from public.enrollments e
            where e.course_revision_id = a.course_revision_id and e.user_id = auth.uid()
          )
        )
      )
  );
$$;

create or replace function private.can_edit_assessment(target_assessment_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.assessments a
    where a.id = target_assessment_id
      and a.status = 'draft'
      and private.can_edit_revision(a.course_revision_id)
  );
$$;

create or replace function private.has_permission(permission_name text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select auth.uid() is not null and exists (
    select 1
    from public.user_permissions up
    join public.permissions p on p.key = up.permission_key
    where up.user_id = auth.uid()
      and up.permission_key = permission_name
      and p.is_active
      and up.revoked_at is null
      and up.valid_from <= now()
      and (up.expires_at is null or up.expires_at > now())
  );
$$;

revoke all on function private.is_course_owner(uuid) from public, anon, authenticated;
revoke all on function private.can_read_course(uuid) from public, anon, authenticated;
revoke all on function private.can_edit_draft_course(uuid) from public, anon, authenticated;
revoke all on function private.can_read_revision(uuid) from public, anon, authenticated;
revoke all on function private.can_edit_revision(uuid) from public, anon, authenticated;
revoke all on function private.can_read_module(uuid) from public, anon, authenticated;
revoke all on function private.can_edit_module(uuid) from public, anon, authenticated;
revoke all on function private.can_read_lesson(uuid) from public, anon, authenticated;
revoke all on function private.can_edit_lesson(uuid) from public, anon, authenticated;
revoke all on function private.is_enrollment_owner(uuid) from public, anon, authenticated;
revoke all on function private.can_read_assessment(uuid) from public, anon, authenticated;
revoke all on function private.can_edit_assessment(uuid) from public, anon, authenticated;
revoke all on function private.has_permission(text) from public, anon, authenticated;

grant execute on function private.can_read_course(uuid) to anon, authenticated;
grant execute on function private.can_read_revision(uuid) to anon, authenticated;
grant execute on function private.can_read_module(uuid) to anon, authenticated;
grant execute on function private.can_read_lesson(uuid) to anon, authenticated;
grant execute on function private.is_course_owner(uuid) to authenticated;
grant execute on function private.can_edit_draft_course(uuid) to authenticated;
grant execute on function private.can_edit_revision(uuid) to authenticated;
grant execute on function private.can_edit_module(uuid) to authenticated;
grant execute on function private.can_edit_lesson(uuid) to authenticated;
grant execute on function private.is_enrollment_owner(uuid) to authenticated;
grant execute on function private.can_read_assessment(uuid) to authenticated;
grant execute on function private.can_edit_assessment(uuid) to authenticated;
grant execute on function private.has_permission(text) to authenticated;

create or replace function public.record_consent(
  consent_purpose text,
  consent_document_version text,
  consent_action text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := auth.uid();
  record_id uuid;
begin
  if actor_id is null then
    raise exception 'authentication required' using errcode = '42501';
  end if;

  insert into public.consent_records (user_id, purpose, document_version, action)
  values (actor_id, consent_purpose, consent_document_version, consent_action)
  returning id into record_id;

  return record_id;
end;
$$;

revoke all on function public.record_consent(text, text, text) from public, anon;
grant execute on function public.record_consent(text, text, text) to authenticated;

-- Remove implicit access before granting only the minimum columns below.
revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;

alter table public.profiles enable row level security;
alter table public.profiles force row level security;
alter table public.user_settings enable row level security;
alter table public.user_settings force row level security;
alter table public.consent_records enable row level security;
alter table public.consent_records force row level security;
alter table public.categories enable row level security;
alter table public.categories force row level security;
alter table public.courses enable row level security;
alter table public.courses force row level security;
alter table public.course_revisions enable row level security;
alter table public.course_revisions force row level security;
alter table public.course_modules enable row level security;
alter table public.course_modules force row level security;
alter table public.lessons enable row level security;
alter table public.lessons force row level security;
alter table public.lesson_resources enable row level security;
alter table public.lesson_resources force row level security;
alter table public.enrollments enable row level security;
alter table public.enrollments force row level security;
alter table public.lesson_progress enable row level security;
alter table public.lesson_progress force row level security;
alter table public.assessments enable row level security;
alter table public.assessments force row level security;
alter table public.assessment_questions enable row level security;
alter table public.assessment_questions force row level security;
alter table public.assessment_options enable row level security;
alter table public.assessment_options force row level security;
alter table public.assessment_attempts enable row level security;
alter table public.assessment_attempts force row level security;
alter table public.assessment_answers enable row level security;
alter table public.assessment_answers force row level security;
alter table public.certification_requests enable row level security;
alter table public.certification_requests force row level security;
alter table public.certification_decisions enable row level security;
alter table public.certification_decisions force row level security;
alter table public.certificates enable row level security;
alter table public.certificates force row level security;
alter table public.permissions enable row level security;
alter table public.permissions force row level security;
alter table public.user_permissions enable row level security;
alter table public.user_permissions force row level security;
alter table public.audit_logs enable row level security;
alter table public.audit_logs force row level security;

-- Profiles and settings.
create policy profiles_select_public_or_self on public.profiles for select
  using ((is_public and deleted_at is null) or user_id = auth.uid());
create policy profiles_update_self on public.profiles for update
  using (user_id = auth.uid() and deleted_at is null)
  with check (user_id = auth.uid() and deleted_at is null);

grant select (user_id, username, display_name, avatar_url, bio, is_public, created_at, updated_at)
  on public.profiles to anon, authenticated;
grant update (username, display_name, avatar_url, bio, is_public)
  on public.profiles to authenticated;

create policy user_settings_select_self on public.user_settings for select
  using (user_id = auth.uid());
create policy user_settings_update_self on public.user_settings for update
  using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select on public.user_settings to authenticated;
grant update (locale, theme, privacy) on public.user_settings to authenticated;

create policy consent_records_select_self on public.consent_records for select
  using (user_id = auth.uid());
grant select (id, user_id, purpose, document_version, action, occurred_at)
  on public.consent_records to authenticated;

-- Public taxonomy and owned course drafts.
create policy categories_select_active on public.categories for select using (is_active);
grant select on public.categories to anon, authenticated;

create policy courses_select_visible_or_owned on public.courses for select
  using ((status = 'published' and moderation_status = 'visible') or owner_id = auth.uid());
create policy courses_insert_owned_draft on public.courses for insert
  with check (
    owner_id = auth.uid() and status = 'draft' and moderation_status = 'visible'
    and current_revision_id is null and published_at is null and archived_at is null
  );
create policy courses_update_owned_draft on public.courses for update
  using (owner_id = auth.uid() and status = 'draft' and current_revision_id is null)
  with check (owner_id = auth.uid() and status = 'draft' and current_revision_id is null);
grant select on public.courses to anon, authenticated;
grant insert (id, owner_id, category_id, slug) on public.courses to authenticated;
grant update (category_id, slug) on public.courses to authenticated;

create policy course_revisions_select_visible_or_owned on public.course_revisions for select
  using (private.can_read_revision(id));
create policy course_revisions_insert_owned_draft on public.course_revisions for insert
  with check (private.can_edit_draft_course(course_id) and activated_at is null);
create policy course_revisions_update_owned_draft on public.course_revisions for update
  using (private.can_edit_revision(id)) with check (private.can_edit_revision(id));
grant select on public.course_revisions to anon, authenticated;
grant insert (
  id, course_id, revision_number, title, description, objectives, prerequisites,
  level, estimated_minutes, cover_path, content_license, change_summary
) on public.course_revisions to authenticated;
grant update (
  title, description, objectives, prerequisites, level, estimated_minutes,
  cover_path, content_license, change_summary
) on public.course_revisions to authenticated;

create policy course_modules_select_visible_or_owned on public.course_modules for select
  using (private.can_read_revision(course_revision_id));
create policy course_modules_insert_owned_draft on public.course_modules for insert
  with check (private.can_edit_revision(course_revision_id));
create policy course_modules_update_owned_draft on public.course_modules for update
  using (private.can_edit_module(id)) with check (private.can_edit_revision(course_revision_id));
create policy course_modules_delete_owned_draft on public.course_modules for delete
  using (private.can_edit_module(id));
grant select on public.course_modules to anon, authenticated;
grant insert (id, course_revision_id, title, description, position, is_required)
  on public.course_modules to authenticated;
grant update (title, description, position, is_required) on public.course_modules to authenticated;
grant delete on public.course_modules to authenticated;

create policy lessons_select_visible_or_owned on public.lessons for select
  using (private.can_read_module(course_module_id));
create policy lessons_insert_owned_draft on public.lessons for insert
  with check (private.can_edit_module(course_module_id));
create policy lessons_update_owned_draft on public.lessons for update
  using (private.can_edit_lesson(id)) with check (private.can_edit_module(course_module_id));
create policy lessons_delete_owned_draft on public.lessons for delete
  using (private.can_edit_lesson(id));
grant select on public.lessons to anon, authenticated;
grant insert (
  id, course_module_id, title, description, position, lesson_type, video_provider,
  video_id, estimated_minutes, is_required
) on public.lessons to authenticated;
grant update (
  title, description, position, lesson_type, video_provider, video_id,
  estimated_minutes, is_required
) on public.lessons to authenticated;
grant delete on public.lessons to authenticated;

create policy lesson_resources_select_visible_or_owned on public.lesson_resources for select
  using (private.can_read_lesson(lesson_id));
create policy lesson_resources_insert_owned_draft on public.lesson_resources for insert
  with check (private.can_edit_lesson(lesson_id));
create policy lesson_resources_update_owned_draft on public.lesson_resources for update
  using (private.can_edit_lesson(lesson_id)) with check (private.can_edit_lesson(lesson_id));
create policy lesson_resources_delete_owned_draft on public.lesson_resources for delete
  using (private.can_edit_lesson(lesson_id));
grant select on public.lesson_resources to anon, authenticated;
grant insert (id, lesson_id, title, resource_type, external_url, storage_path, position)
  on public.lesson_resources to authenticated;
grant update (title, resource_type, external_url, storage_path, position)
  on public.lesson_resources to authenticated;
grant delete on public.lesson_resources to authenticated;

-- Enrollment and progress. Derived completion/percentage columns are not client writable.
create policy enrollments_select_self on public.enrollments for select using (user_id = auth.uid());
create policy enrollments_insert_self_published_revision on public.enrollments for insert
  with check (
    user_id = auth.uid() and status = 'active' and completed_at is null
    and exists (
      select 1 from public.courses c
      where c.id = course_id and c.status = 'published' and c.moderation_status = 'visible'
        and c.current_revision_id = course_revision_id
    )
  );
grant select on public.enrollments to authenticated;
grant insert (id, user_id, course_id, course_revision_id) on public.enrollments to authenticated;

create policy lesson_progress_select_self on public.lesson_progress for select
  using (private.is_enrollment_owner(enrollment_id));
create policy lesson_progress_insert_self on public.lesson_progress for insert
  with check (private.is_enrollment_owner(enrollment_id) and confirmed_by = 'user');
create policy lesson_progress_update_self on public.lesson_progress for update
  using (private.is_enrollment_owner(enrollment_id))
  with check (private.is_enrollment_owner(enrollment_id) and confirmed_by = 'user');
grant select on public.lesson_progress to authenticated;
grant insert (id, enrollment_id, lesson_id, is_completed, completed_at)
  on public.lesson_progress to authenticated;
grant update (is_completed, completed_at) on public.lesson_progress to authenticated;

-- Assessment authoring/attempt APIs remain blocked by PD-009. Only safe read projections are granted.
create policy assessments_select_owner_or_enrolled on public.assessments for select
  using (private.can_read_assessment(id));
create policy assessment_questions_select_owner_or_enrolled on public.assessment_questions for select
  using (private.can_read_assessment(assessment_id));
create policy assessment_options_select_owner_or_enrolled on public.assessment_options for select
  using (exists (
    select 1 from public.assessment_questions q
    where q.id = question_id and private.can_read_assessment(q.assessment_id)
  ));
grant select (
  id, course_revision_id, lesson_id, title, status, revision_number,
  passing_score, max_attempts, is_required, created_at, updated_at
) on public.assessments to authenticated;
grant select (id, assessment_id, question_type, prompt, points, position, created_at, updated_at)
  on public.assessment_questions to authenticated;
grant select (id, question_id, label, position, created_at, updated_at)
  on public.assessment_options to authenticated;

-- Permission catalog and own grants are readable; no client may grant or revoke.
create policy permissions_select_active on public.permissions for select using (is_active);
create policy user_permissions_select_self on public.user_permissions for select
  using (user_id = auth.uid());
grant select (key, description, scope_type) on public.permissions to authenticated;
grant select (id, user_id, permission_key, scope, valid_from, expires_at, revoked_at)
  on public.user_permissions to authenticated;

-- certification_*, certificates, assessment_attempts/answers and audit_logs intentionally have
-- RLS enabled with no client policies or grants: deny by default until their PDs are approved.

