# Modelo conceitual proposto

O modelo separa identidade, conteúdo, aprendizagem, avaliação, certificação e governança. É uma proposta normalizada para validação; nenhuma migração foi criada.

## Agregados

- **Identidade:** `Profile`, `UserSettings`, `ConsentRecord`; a credencial permanece exclusivamente em Supabase Auth.
- **Conteúdo:** `Category`, `Course`, `CourseRevision`, `CourseModule`, `Lesson`, `LessonResource`.
- **Aprendizagem:** `Enrollment`, `LessonProgress`.
- **Avaliação:** `Assessment`, `AssessmentQuestion`, `AssessmentOption`, `AssessmentAttempt`, `AssessmentAnswer`.
- **Certificação:** `CertificationRequest`, `CertificationDecision`, `Certificate`.
- **Governança:** `Report`, `ModerationAction`, `Permission`, `UserPermission`, `AuditLog`.

## Cardinalidades principais

Um usuário possui um perfil/configuração e muitos cursos, consentimentos, inscrições, progressos e tentativas. Um curso possui muitas revisões; uma revisão possui módulos, aulas, recursos e avaliações. Uma inscrição une usuário e curso uma única vez. Uma solicitação de certificação refere uma revisão e possui decisões históricas; um certificado refere conclusão, autorização e snapshot imutável. Uma denúncia aponta exatamente um tipo/alvo lógico e possui ações de moderação.

## Decisões de normalização

Categorias, permissões e estruturas educacionais são normalizadas. Snapshots JSONB são exceções deliberadas somente para evidência histórica imutável (certificado/decisão), não fonte operacional. Estado editorial, moderação e certificação não são combinados num único enum. E-mail/senha não são duplicados.
