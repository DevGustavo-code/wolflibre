begin;

create extension if not exists pgtap with schema extensions;
select extensions.no_plan();

select extensions.has_table('public', 'profiles', 'profiles exists');
select extensions.has_table('public', 'user_settings', 'user_settings exists');
select extensions.has_table('public', 'user_private_profiles', 'private registration profile exists');
select extensions.has_table('public', 'consent_records', 'consent_records exists');
select extensions.has_table('public', 'categories', 'categories exists');
select extensions.has_table('public', 'courses', 'courses exists');
select extensions.has_table('public', 'course_revisions', 'course_revisions exists');
select extensions.has_table('public', 'course_modules', 'course_modules exists');
select extensions.has_table('public', 'lessons', 'lessons exists');
select extensions.has_table('public', 'lesson_resources', 'lesson_resources exists');
select extensions.has_table('public', 'enrollments', 'enrollments exists');
select extensions.has_table('public', 'lesson_progress', 'lesson_progress exists');
select extensions.has_table('public', 'assessments', 'assessments exists');
select extensions.has_table('public', 'assessment_questions', 'assessment_questions exists');
select extensions.has_table('public', 'assessment_options', 'assessment_options exists');
select extensions.has_table('public', 'assessment_attempts', 'assessment_attempts exists');
select extensions.has_table('public', 'assessment_answers', 'assessment_answers exists');
select extensions.has_table('public', 'certification_requests', 'certification_requests exists');
select extensions.has_table('public', 'certification_decisions', 'certification_decisions exists');
select extensions.has_table('public', 'certificates', 'certificates exists');
select extensions.has_table('public', 'permissions', 'permissions exists');
select extensions.has_table('public', 'user_permissions', 'user_permissions exists');
select extensions.has_table('public', 'audit_logs', 'audit_logs exists');

select extensions.ok(
  not exists (
    select 1 from information_schema.tables
    where table_schema = 'public' and table_name in ('reports', 'moderation_actions')
  ),
  'PD-020 blocked reports and moderation_actions'
);

select extensions.col_is_pk('public', 'profiles', 'user_id', 'profile user_id is the primary key');
select extensions.col_is_fk('public', 'profiles', 'user_id', 'profile references auth.users');
select extensions.col_is_fk('public', 'user_private_profiles', 'user_id', 'private profile references auth.users');
select extensions.is(
  (select column_default from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles' and column_name = 'is_public'),
  'false',
  'PD-003: profiles are private by default'
);
select extensions.col_is_fk('public', 'courses', 'owner_id', 'course owner references auth.users');
select extensions.col_is_fk('public', 'enrollments', 'course_revision_id', 'enrollment revision is constrained');
select extensions.col_is_fk('public', 'lesson_progress', 'lesson_id', 'progress references a lesson');

select extensions.has_index('public', 'courses', 'courses_slug_key', 'course slug has a unique index');
select extensions.has_index('public', 'enrollments', 'enrollments_user_status_idx', 'personal learning list is indexed');
select extensions.has_index('public', 'user_permissions', 'user_permissions_active_idx', 'permission checks are indexed');
select extensions.has_index('public', 'certificates', 'certificates_verification_code_hash_key', 'certificate hash is unique');

select extensions.ok(
  not exists (
    select 1
    from pg_class c
    join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public'
      and c.relkind = 'r'
      and c.relname in (
        'profiles', 'user_settings', 'user_private_profiles', 'consent_records', 'categories', 'courses',
        'course_revisions', 'course_modules', 'lessons', 'lesson_resources',
        'enrollments', 'lesson_progress', 'assessments', 'assessment_questions',
        'assessment_options', 'assessment_attempts', 'assessment_answers',
        'certification_requests', 'certification_decisions', 'certificates',
        'permissions', 'user_permissions', 'audit_logs'
      )
      and (not c.relrowsecurity or not c.relforcerowsecurity)
  ),
  'RLS and FORCE RLS are enabled on all 23 application tables'
);

select extensions.ok(
  not has_table_privilege('anon', 'public.audit_logs', 'select')
  and not has_table_privilege('authenticated', 'public.audit_logs', 'insert')
  and not has_table_privilege('authenticated', 'public.certificates', 'insert')
  and not has_table_privilege('authenticated', 'public.assessment_attempts', 'insert'),
  'blocked sensitive structures have no client grants'
);

select extensions.ok(
  not has_table_privilege('anon', 'public.user_private_profiles', 'select')
  and has_column_privilege('authenticated', 'public.user_private_profiles', 'full_name', 'select')
  and has_column_privilege('authenticated', 'public.user_private_profiles', 'phone', 'update')
  and not has_column_privilege('anon', 'public.profiles', 'avatar_url', 'select')
  and not has_column_privilege('authenticated', 'public.profiles', 'avatar_url', 'update'),
  'PD-003/PD-004: private contact data and avatar URL remain protected'
);

select extensions.ok(
  not has_function_privilege(
    'authenticated',
    'public.record_consent(text,text,text)',
    'execute'
  ),
  'RF-005/PD-002: consent recording remains blocked until official legal documents are configured'
);

select extensions.ok(
  not has_column_privilege('authenticated', 'public.courses', 'owner_id', 'update')
  and not has_column_privilege('authenticated', 'public.courses', 'status', 'update')
  and not has_column_privilege('authenticated', 'public.courses', 'moderation_status', 'update')
  and not has_column_privilege('authenticated', 'public.assessment_options', 'is_correct', 'select'),
  'CT-018/CT-027: mass-assignment and answer-key columns are not granted'
);

select extensions.ok(
  exists (
    select 1 from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'private' and p.proname = 'has_permission'
      and p.prosecdef and array_to_string(p.proconfig, ',') like '%search_path=%'
  ),
  'permission helper is SECURITY DEFINER with an empty search_path'
);

select * from extensions.finish();
rollback;

