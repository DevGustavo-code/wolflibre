begin;

create extension if not exists pgtap with schema extensions;
select extensions.no_plan();

-- Ephemeral synthetic identities. Empty password hashes cannot be used for login.
insert into auth.users (
  id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at
) values
  ('00000000-0000-4000-8000-000000000001', 'authenticated', 'authenticated', 'alice@example.invalid', '', now(), '{}', '{}', now(), now()),
  ('00000000-0000-4000-8000-000000000002', 'authenticated', 'authenticated', 'bob@example.invalid', '', now(), '{}', '{}', now(), now()),
  ('00000000-0000-4000-8000-000000000003', 'authenticated', 'authenticated', 'certifier@example.invalid', '', now(), '{}', '{}', now(), now()),
  ('00000000-0000-4000-8000-000000000004', 'authenticated', 'authenticated', 'moderator@example.invalid', '', now(), '{}', '{}', now(), now());

update public.profiles set username = 'alice-dev', display_name = 'Alice fictícia', is_public = true
where user_id = '00000000-0000-4000-8000-000000000001';
update public.profiles set username = 'bob-dev', display_name = 'Bob fictício', is_public = false
where user_id = '00000000-0000-4000-8000-000000000002';
update public.user_private_profiles set full_name = 'Alice Privada', phone = '+15555550101'
where user_id = '00000000-0000-4000-8000-000000000001';
update public.user_private_profiles set full_name = 'Bob Privado', phone = '+15555550102'
where user_id = '00000000-0000-4000-8000-000000000002';

insert into public.categories (id, slug, name_i18n) values
  ('10000000-0000-4000-8000-000000000010', 'testes-locais', '{"pt-BR":"Testes locais"}');

insert into public.courses (id, owner_id, category_id, slug) values
  ('20000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000010', 'rascunho-alice'),
  ('20000000-0000-4000-8000-000000000002', '00000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000010', 'publicado-alice');

insert into public.course_revisions (
  id, course_id, revision_number, title, description, estimated_minutes
) values
  ('21000000-0000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000001', 1, 'Rascunho fictício', 'Conteúdo de teste.', 10),
  ('21000000-0000-4000-8000-000000000002', '20000000-0000-4000-8000-000000000002', 1, 'Curso publicado fictício', 'Conteúdo de teste.', 10);

update public.course_revisions set activated_at = now()
where id = '21000000-0000-4000-8000-000000000002';
update public.courses
set status = 'published', current_revision_id = '21000000-0000-4000-8000-000000000002', published_at = now()
where id = '20000000-0000-4000-8000-000000000002';

insert into public.course_modules (id, course_revision_id, title, position) values
  ('22000000-0000-4000-8000-000000000001', '21000000-0000-4000-8000-000000000001', 'Módulo draft', 0),
  ('22000000-0000-4000-8000-000000000002', '21000000-0000-4000-8000-000000000002', 'Módulo publicado', 0);
insert into public.lessons (id, course_module_id, title, position, lesson_type) values
  ('23000000-0000-4000-8000-000000000001', '22000000-0000-4000-8000-000000000001', 'Aula draft', 0, 'text'),
  ('23000000-0000-4000-8000-000000000002', '22000000-0000-4000-8000-000000000002', 'Aula publicada', 0, 'text');

insert into public.enrollments (id, user_id, course_id, course_revision_id) values
  ('30000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000002', '21000000-0000-4000-8000-000000000002'),
  ('30000000-0000-4000-8000-000000000002', '00000000-0000-4000-8000-000000000002', '20000000-0000-4000-8000-000000000002', '21000000-0000-4000-8000-000000000002');

insert into public.user_permissions (id, user_id, permission_key, granted_by, reason) values
  ('40000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000003', 'certification.review', null, 'Ephemeral test bootstrap'),
  ('40000000-0000-4000-8000-000000000002', '00000000-0000-4000-8000-000000000004', 'moderation.review', null, 'Ephemeral test bootstrap');

set local role anon;
select extensions.is((select count(*)::integer from public.courses), 1, 'CT-009/CT-011: anon sees published course, not draft');
select extensions.is((select count(*)::integer from public.profiles), 1, 'CT-007/CT-048: anon sees only public profiles');
select extensions.throws_ok(
  $$select phone from public.user_private_profiles$$,
  '42501', null, 'PD-003: anon cannot read private contact data'
);
reset role;

set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-000000000001","role":"authenticated"}', true);
select extensions.is((select count(*)::integer from public.courses), 2, 'CT-013: owner sees own draft and public course');
select extensions.is((select count(*)::integer from public.enrollments), 1, 'CT-022/CT-047: Alice sees only her enrollment');
select extensions.throws_ok(
  $$insert into public.enrollments (user_id, course_id, course_revision_id)
    values ('00000000-0000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000002', '21000000-0000-4000-8000-000000000002')$$,
  '23505', null, 'CT-012: duplicate enrollment is rejected by database uniqueness'
);
select extensions.is((select count(*)::integer from public.user_private_profiles), 1, 'PD-003: Alice sees only her private profile');
select extensions.is_empty(
  $$update public.user_private_profiles set phone = '+15555550999'
    where user_id = '00000000-0000-4000-8000-000000000002' returning user_id$$,
  'PD-003: Alice cannot update Bob private contact data'
);
select extensions.is_empty(
  $$update public.profiles set bio = 'Biografia fictícia'
    where user_id = '00000000-0000-4000-8000-000000000002' returning user_id$$,
  'CT-006: Alice cannot update Bob profile'
);
select extensions.throws_ok(
  $$update public.courses set status = 'published' where id = '20000000-0000-4000-8000-000000000001'$$,
  '42501', null, 'CT-018: owner cannot mass-assign course status'
);
select extensions.throws_ok(
  $$insert into public.lesson_progress (enrollment_id, lesson_id, is_completed, completed_at)
    values ('30000000-0000-4000-8000-000000000002', '23000000-0000-4000-8000-000000000002', true, now())$$,
  '42501', null, 'CT-022: Alice cannot write Bob progress'
);
select extensions.throws_ok(
  $$insert into public.lesson_progress (enrollment_id, lesson_id, is_completed, completed_at)
    values ('30000000-0000-4000-8000-000000000001', '23000000-0000-4000-8000-000000000001', true, now())$$,
  '23514', null, 'scenario 7: lesson from another revision is rejected'
);
select extensions.throws_ok(
  $$insert into public.user_permissions (user_id, permission_key, reason)
    values ('00000000-0000-4000-8000-000000000001', 'permissions.manage', 'self escalation')$$,
  '42501', null, 'CT-045: user cannot grant privileges to self'
);
select extensions.throws_ok(
  $$update public.audit_logs set result = 'succeeded'$$,
  '42501', null, 'CT-050: client cannot alter audit logs'
);
select extensions.throws_ok(
  $$select public.record_consent('terms', 'unapproved', 'accepted')$$,
  '42501', null, 'RF-005/PD-002: client cannot fabricate consent while official documents are unconfigured'
);
reset role;

set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-000000000003","role":"authenticated"}', true);
select extensions.ok(private.has_permission('certification.review'), 'CT-043: certifier has certification permission');
select extensions.ok(not private.has_permission('moderation.review'), 'CT-043: certifier does not inherit moderation');
select extensions.throws_ok(
  $$insert into public.certificates (
      enrollment_id, decision_id, recipient_id, verification_code_hash, snapshot
    ) values (
      '30000000-0000-4000-8000-000000000001', gen_random_uuid(),
      '00000000-0000-4000-8000-000000000001', repeat('a', 64), '{}'
    )$$,
  '42501', null, 'scenario 13: certifier cannot directly emit certificates'
);
reset role;

set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-000000000004","role":"authenticated"}', true);
select extensions.ok(private.has_permission('moderation.review'), 'CT-043: moderator has moderation permission');
select extensions.ok(not private.has_permission('certification.review'), 'CT-043: moderator does not inherit certification');
reset role;

select * from extensions.finish();
rollback;

