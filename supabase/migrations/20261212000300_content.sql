-- RF-007..RF-015; RN-013..RN-036. Publication transitions remain blocked pending PD-005/PD-008/PD-016.

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.categories(id) on delete restrict,
  slug extensions.citext not null,
  name_i18n jsonb not null,
  is_active boolean not null default true,
  position integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint categories_slug_format check (slug::text ~ '^[a-z0-9][a-z0-9-]{1,62}$'),
  constraint categories_name_i18n_object check (jsonb_typeof(name_i18n) = 'object'),
  constraint categories_name_pt_br check (name_i18n ? 'pt-BR'),
  constraint categories_position_nonnegative check (position >= 0),
  constraint categories_not_self_parent check (parent_id is null or parent_id <> id)
);

create unique index categories_slug_key on public.categories (lower(slug::text));
create index categories_parent_position_idx on public.categories (parent_id, position, id);

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete restrict,
  category_id uuid references public.categories(id) on delete restrict,
  slug extensions.citext not null,
  status public.course_status not null default 'draft',
  moderation_status public.moderation_status not null default 'visible',
  current_revision_id uuid,
  published_at timestamptz,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  version integer not null default 1,
  constraint courses_slug_format check (slug::text ~ '^[a-z0-9][a-z0-9-]{2,99}$'),
  constraint courses_version_positive check (version > 0),
  constraint courses_published_at_consistency check (
    (status = 'published' and published_at is not null and archived_at is null)
    or (status <> 'published')
  ),
  constraint courses_archived_at_consistency check (
    (status = 'archived' and archived_at is not null)
    or (status <> 'archived' and archived_at is null)
  )
);

create unique index courses_slug_key on public.courses (lower(slug::text));
create index courses_owner_updated_idx on public.courses (owner_id, updated_at desc, id);
create index courses_category_catalog_idx
  on public.courses (category_id, published_at desc, id)
  where status = 'published' and moderation_status = 'visible';
create index courses_catalog_idx
  on public.courses (published_at desc, id)
  where status = 'published' and moderation_status = 'visible';

create table public.course_revisions (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete restrict,
  revision_number integer not null,
  title text not null,
  description text not null,
  objectives jsonb not null default '[]'::jsonb,
  prerequisites jsonb not null default '[]'::jsonb,
  level text,
  estimated_minutes integer,
  cover_path text,
  content_license text,
  change_summary text,
  activated_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint course_revisions_number_positive check (revision_number > 0),
  constraint course_revisions_title_length check (char_length(title) between 1 and 160),
  constraint course_revisions_description_length check (char_length(description) between 1 and 10000),
  constraint course_revisions_objectives_array check (jsonb_typeof(objectives) = 'array'),
  constraint course_revisions_prerequisites_array check (jsonb_typeof(prerequisites) = 'array'),
  constraint course_revisions_level_length check (level is null or char_length(level) between 1 and 40),
  constraint course_revisions_minutes_positive check (estimated_minutes is null or estimated_minutes > 0),
  constraint course_revisions_cover_path_relative check (cover_path is null or cover_path !~ '^[a-z]+://'),
  constraint course_revisions_license_length check (content_license is null or char_length(content_license) <= 100),
  constraint course_revisions_course_id_id_key unique (course_id, id)
);

create unique index course_revisions_course_number_key
  on public.course_revisions (course_id, revision_number);
create index course_revisions_course_created_idx
  on public.course_revisions (course_id, created_at desc, id);

alter table public.courses
  add constraint courses_current_revision_fk
  foreign key (id, current_revision_id)
  references public.course_revisions(course_id, id) on delete restrict;

create table public.course_modules (
  id uuid primary key default gen_random_uuid(),
  course_revision_id uuid not null references public.course_revisions(id) on delete restrict,
  title text not null,
  description text,
  position integer not null,
  is_required boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint course_modules_title_length check (char_length(title) between 1 and 160),
  constraint course_modules_description_length check (description is null or char_length(description) <= 5000),
  constraint course_modules_position_nonnegative check (position >= 0),
  constraint course_modules_revision_position_key unique (course_revision_id, position)
);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_module_id uuid not null references public.course_modules(id) on delete restrict,
  title text not null,
  description text,
  position integer not null,
  lesson_type text not null,
  video_provider text,
  video_id text,
  estimated_minutes integer,
  is_required boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint lessons_title_length check (char_length(title) between 1 and 160),
  constraint lessons_description_length check (description is null or char_length(description) <= 5000),
  constraint lessons_position_nonnegative check (position >= 0),
  constraint lessons_type_check check (lesson_type in ('video', 'text', 'mixed')),
  constraint lessons_video_provider_check check (video_provider is null or video_provider = 'youtube'),
  constraint lessons_video_pair_check check ((video_provider is null) = (video_id is null)),
  constraint lessons_video_id_format check (video_id is null or video_id ~ '^[A-Za-z0-9_-]{11}$'),
  constraint lessons_minutes_positive check (estimated_minutes is null or estimated_minutes > 0),
  constraint lessons_module_position_key unique (course_module_id, position)
);

create table public.lesson_resources (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete restrict,
  title text not null,
  resource_type text not null,
  external_url text,
  storage_path text,
  position integer not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint lesson_resources_title_length check (char_length(title) between 1 and 160),
  constraint lesson_resources_type_length check (char_length(resource_type) between 1 and 40),
  constraint lesson_resources_single_source check ((external_url is null) <> (storage_path is null)),
  constraint lesson_resources_external_https check (external_url is null or external_url ~ '^https://'),
  constraint lesson_resources_storage_relative check (storage_path is null or storage_path !~ '^[a-z]+://'),
  constraint lesson_resources_position_nonnegative check (position >= 0),
  constraint lesson_resources_lesson_position_key unique (lesson_id, position)
);

create index course_modules_revision_idx on public.course_modules (course_revision_id, position, id);
create index lessons_module_idx on public.lessons (course_module_id, position, id);
create index lesson_resources_lesson_idx on public.lesson_resources (lesson_id, position, id);

create trigger categories_set_updated_at before update on public.categories
for each row execute function private.set_updated_at();
create trigger courses_set_updated_at before update on public.courses
for each row execute function private.set_updated_at();
create trigger course_revisions_set_updated_at before update on public.course_revisions
for each row execute function private.set_updated_at();
create trigger course_modules_set_updated_at before update on public.course_modules
for each row execute function private.set_updated_at();
create trigger lessons_set_updated_at before update on public.lessons
for each row execute function private.set_updated_at();
create trigger lesson_resources_set_updated_at before update on public.lesson_resources
for each row execute function private.set_updated_at();

comment on column public.courses.status is
  'Direct client updates are revoked. Publish/unpublish/archive functions are intentionally absent pending PD-008/PD-016.';

