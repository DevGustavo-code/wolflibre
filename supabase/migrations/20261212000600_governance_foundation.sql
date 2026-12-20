-- RF-021..RF-023/RF-026/RF-030 persistence only.
-- PD-010..PD-015 block certification workflows; PD-020 blocks reports/moderation_actions.

create table public.certification_requests (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete restrict,
  course_revision_id uuid not null references public.course_revisions(id) on delete restrict,
  requester_id uuid not null references auth.users(id) on delete restrict,
  issuer_key text,
  status public.certification_request_status not null default 'pending',
  submitted_snapshot jsonb not null,
  submitted_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  constraint certification_requests_issuer_length check (issuer_key is null or char_length(issuer_key) between 1 and 120),
  constraint certification_requests_snapshot_object check (jsonb_typeof(submitted_snapshot) = 'object'),
  constraint certification_requests_course_revision_fk
    foreign key (course_id, course_revision_id)
    references public.course_revisions(course_id, id) on delete restrict
);

create table public.certification_decisions (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.certification_requests(id) on delete restrict,
  decider_id uuid not null references auth.users(id) on delete restrict,
  decision text not null,
  reason text not null,
  validated_minutes integer,
  issuer_snapshot jsonb,
  effective_at timestamptz not null default now(),
  revokes_decision_id uuid references public.certification_decisions(id) on delete restrict,
  created_at timestamptz not null default now(),
  constraint certification_decisions_decision_check check (decision in ('approved', 'rejected', 'revoked')),
  constraint certification_decisions_reason_length check (char_length(reason) between 1 and 5000),
  constraint certification_decisions_minutes_positive check (validated_minutes is null or validated_minutes > 0),
  constraint certification_decisions_snapshot_object check (
    issuer_snapshot is null or jsonb_typeof(issuer_snapshot) = 'object'
  ),
  constraint certification_decisions_revocation_consistency check (
    (decision = 'revoked' and revokes_decision_id is not null)
    or (decision <> 'revoked' and revokes_decision_id is null)
  ),
  constraint certification_decisions_not_self_revoke check (revokes_decision_id is null or revokes_decision_id <> id)
);

create table public.certificates (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid not null references public.enrollments(id) on delete restrict,
  decision_id uuid not null references public.certification_decisions(id) on delete restrict,
  recipient_id uuid not null references auth.users(id) on delete restrict,
  verification_code_hash text not null,
  snapshot jsonb not null,
  issued_at timestamptz not null default now(),
  revoked_at timestamptz,
  revocation_reason text,
  pdf_path text,
  created_at timestamptz not null default now(),
  constraint certificates_code_hash_format check (verification_code_hash ~ '^[0-9a-f]{64}$'),
  constraint certificates_snapshot_object check (jsonb_typeof(snapshot) = 'object'),
  constraint certificates_revocation_consistency check (
    (revoked_at is null and revocation_reason is null)
    or (revoked_at is not null and char_length(revocation_reason) between 1 and 5000)
  ),
  constraint certificates_pdf_path_relative check (pdf_path is null or pdf_path !~ '^[a-z]+://'),
  constraint certificates_enrollment_decision_key unique (enrollment_id, decision_id)
);

create table public.permissions (
  key text primary key,
  description text not null,
  scope_type text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint permissions_key_format check (key ~ '^[a-z]+(\.[a-z]+)+$'),
  constraint permissions_description_length check (char_length(description) between 1 and 500),
  constraint permissions_scope_type_check check (scope_type in ('installation', 'course'))
);

create table public.user_permissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete restrict,
  permission_key text not null references public.permissions(key) on delete restrict,
  scope jsonb not null default '{}'::jsonb,
  granted_by uuid references auth.users(id) on delete restrict,
  reason text not null,
  valid_from timestamptz not null default now(),
  expires_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  constraint user_permissions_scope_object check (jsonb_typeof(scope) = 'object'),
  constraint user_permissions_reason_length check (char_length(reason) between 1 and 1000),
  constraint user_permissions_expiry_order check (expires_at is null or expires_at > valid_from),
  constraint user_permissions_revocation_order check (revoked_at is null or revoked_at >= valid_from),
  constraint user_permissions_not_self_granted check (granted_by is null or granted_by <> user_id)
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  resource_type text not null,
  resource_id uuid,
  result text not null,
  correlation_id uuid not null default gen_random_uuid(),
  metadata jsonb not null default '{}'::jsonb,
  occurred_at timestamptz not null default now(),
  constraint audit_logs_action_length check (char_length(action) between 1 and 120),
  constraint audit_logs_resource_type_length check (char_length(resource_type) between 1 and 80),
  constraint audit_logs_result_check check (result in ('succeeded', 'failed', 'denied')),
  constraint audit_logs_metadata_object check (jsonb_typeof(metadata) = 'object'),
  constraint audit_logs_metadata_size check (pg_column_size(metadata) <= 16384)
);

insert into public.permissions (key, description, scope_type) values
  ('certification.review', 'Review certification requests; does not issue certificates.', 'installation'),
  ('moderation.review', 'Review moderation cases after the report model is approved.', 'installation'),
  ('permissions.manage', 'Manage scoped grants through an installation-controlled procedure.', 'installation'),
  ('audit.read', 'Read audit events within an explicitly authorized investigation.', 'installation');

create index certification_requests_queue_idx
  on public.certification_requests (status, submitted_at, id);
create index certification_requests_requester_idx
  on public.certification_requests (requester_id, submitted_at desc, id);
create index certification_decisions_request_idx
  on public.certification_decisions (request_id, effective_at desc, id);
create index certificates_recipient_idx on public.certificates (recipient_id, issued_at desc, id);
create unique index certificates_verification_code_hash_key on public.certificates (verification_code_hash);
create index user_permissions_active_idx
  on public.user_permissions (user_id, permission_key, expires_at, id)
  where revoked_at is null;
create index audit_logs_resource_idx on public.audit_logs (resource_type, resource_id, occurred_at desc, id);
create index audit_logs_actor_idx on public.audit_logs (actor_id, occurred_at desc, id);
create index audit_logs_correlation_idx on public.audit_logs (correlation_id);

create or replace function private.validate_certification_request_relationship()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.courses c
    where c.id = new.course_id and c.owner_id = new.requester_id
  ) then
    raise exception 'certification requester must own the course' using errcode = '23514';
  end if;
  return new;
end;
$$;

create or replace function private.validate_certificate_relationship()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1
    from public.enrollments e
    join public.certification_decisions d on d.id = new.decision_id and d.decision = 'approved'
    join public.certification_requests r on r.id = d.request_id
    where e.id = new.enrollment_id
      and e.user_id = new.recipient_id
      and e.course_id = r.course_id
      and e.course_revision_id = r.course_revision_id
  ) then
    raise exception 'certificate relationships are inconsistent' using errcode = '23514';
  end if;
  return new;
end;
$$;

revoke all on function private.validate_certification_request_relationship() from public, anon, authenticated;
revoke all on function private.validate_certificate_relationship() from public, anon, authenticated;

create trigger certification_requests_validate_relationship
before insert or update of course_id, course_revision_id, requester_id on public.certification_requests
for each row execute function private.validate_certification_request_relationship();

create trigger certificates_validate_relationship
before insert or update of enrollment_id, decision_id, recipient_id on public.certificates
for each row execute function private.validate_certificate_relationship();

create trigger permissions_set_updated_at before update on public.permissions
for each row execute function private.set_updated_at();

comment on table public.certification_requests is
  'Storage foundation only. No client grants or workflow functions until PD-010..PD-015 are approved.';
comment on table public.user_permissions is
  'No production seed grants. Bootstrap is installation-controlled and remains blocked by PD-011.';
comment on table public.audit_logs is
  'Append-only for application roles; direct client writes are revoked.';

