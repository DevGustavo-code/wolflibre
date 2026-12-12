-- Local-only synthetic reference data. Never use this file to grant privileges.
-- These inactive categories are placeholders, not an approved production taxonomy (PD-005).

insert into public.categories (id, slug, name_i18n, is_active, position)
values
  ('10000000-0000-4000-8000-000000000001', 'laboratorio-dev', '{"pt-BR":"Laboratório fictício"}', false, 0),
  ('10000000-0000-4000-8000-000000000002', 'sandbox-dev', '{"pt-BR":"Sandbox fictício"}', false, 1)
on conflict (id) do nothing;

