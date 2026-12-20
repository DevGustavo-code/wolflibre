# Diagrama entidade-relacionamento

O diagrama mantém 25 entidades-alvo após a separação aprovada dos dados cadastrais privados. `REPORTS` e `MODERATION_ACTIONS` ainda não existem fisicamente por PD-020; as outras 23 foram versionadas, embora operações sensíveis permaneçam bloqueadas.

```mermaid
erDiagram
  AUTH_USERS ||--|| PROFILES : has
  AUTH_USERS ||--|| USER_PRIVATE_PROFILES : has_private_contact
  AUTH_USERS ||--|| USER_SETTINGS : configures
  AUTH_USERS ||--o{ CONSENT_RECORDS : records
  AUTH_USERS ||--o{ COURSES : owns
  CATEGORIES ||--o{ COURSES : classifies
  COURSES ||--o{ COURSE_REVISIONS : versions
  COURSE_REVISIONS ||--o{ COURSE_MODULES : contains
  COURSE_MODULES ||--o{ LESSONS : contains
  LESSONS ||--o{ LESSON_RESOURCES : provides
  AUTH_USERS ||--o{ ENROLLMENTS : creates
  COURSES ||--o{ ENROLLMENTS : receives
  COURSE_REVISIONS ||--o{ ENROLLMENTS : starts_on
  ENROLLMENTS ||--o{ LESSON_PROGRESS : tracks
  LESSONS ||--o{ LESSON_PROGRESS : completed
  COURSE_REVISIONS ||--o{ ASSESSMENTS : defines
  ASSESSMENTS ||--o{ ASSESSMENT_QUESTIONS : has
  ASSESSMENT_QUESTIONS ||--o{ ASSESSMENT_OPTIONS : has
  ASSESSMENTS ||--o{ ASSESSMENT_ATTEMPTS : receives
  ENROLLMENTS ||--o{ ASSESSMENT_ATTEMPTS : makes
  ASSESSMENT_ATTEMPTS ||--o{ ASSESSMENT_ANSWERS : contains
  ASSESSMENT_QUESTIONS ||--o{ ASSESSMENT_ANSWERS : answers
  COURSES ||--o{ CERTIFICATION_REQUESTS : requests
  COURSE_REVISIONS ||--o{ CERTIFICATION_REQUESTS : snapshots
  CERTIFICATION_REQUESTS ||--o{ CERTIFICATION_DECISIONS : history
  CERTIFICATION_DECISIONS ||--o{ CERTIFICATES : authorizes
  ENROLLMENTS ||--o{ CERTIFICATES : earns
  AUTH_USERS ||--o{ REPORTS : submits
  REPORTS ||--o{ MODERATION_ACTIONS : resolved_by
  PERMISSIONS ||--o{ USER_PERMISSIONS : grants
  AUTH_USERS ||--o{ USER_PERMISSIONS : receives
  AUTH_USERS ||--o{ AUDIT_LOGS : acts
```

Alvos de denúncia são representados por `target_type + target_id` com função de integridade, pois PostgreSQL não oferece FK polimórfica nativa. Alternativa com tabelas específicas deve ser reavaliada na Sprint 2.
