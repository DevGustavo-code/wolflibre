# Modelo físico PostgreSQL proposto

## Convenções

- schema `public`; UUID com `gen_random_uuid()`; datas `timestamptz` UTC com `now()`;
- nomes `snake_case`; enums PostgreSQL apenas para estados estáveis, ou `text + check` para evolução simples;
- `created_at`, `updated_at` e, quando aplicável, `deleted_at`/`archived_at`;
- FKs indexadas quando usadas por RLS/filtros; índices parciais para estados ativos/publicados;
- triggers pequenas para `updated_at` e auditoria; regra de negócio complexa em função transacional testada;
- JSONB somente em snapshots/metadados limitados, com schema versionado.

## Índices propostos

```sql
-- Exemplos para a futura Sprint 2; não executados.
create unique index profiles_username_key on profiles (lower(username));
create unique index courses_slug_key on courses (lower(slug));
create index courses_catalog_idx on courses (published_at desc, id) where status = 'published';
create index courses_category_catalog_idx on courses (category_id, published_at desc) where status = 'published';
create unique index modules_revision_position_key on course_modules (course_revision_id, position);
create unique index lessons_module_position_key on lessons (course_module_id, position);
create unique index enrollments_user_course_key on enrollments (user_id, course_id);
create unique index progress_enrollment_lesson_key on lesson_progress (enrollment_id, lesson_id);
create index attempts_owner_idx on assessment_attempts (enrollment_id, started_at desc);
create unique index certificates_verification_code_key on certificates (verification_code_hash);
create index reports_queue_idx on reports (status, created_at) where status in ('open', 'in_review');
create index active_permissions_idx on user_permissions (user_id, permission_key, expires_at);
```

Busca inicial pode usar `to_tsvector` em português com coluna gerada/índice GIN, após medir e decidir comportamento multilíngue. Não é necessário mecanismo externo no MVP.

## Concorrência e integridade

Publicação, reordenação, envio/correção, certificação, emissão, moderação e concessão usam transação. `version`/`updated_at` suporta concorrência otimista no editor. Idempotency keys são únicas por ator/operação nas funções críticas. Tamanho de texto/JSON e paginação terão limites definidos na Sprint 2.
