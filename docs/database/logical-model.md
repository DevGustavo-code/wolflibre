# Modelo lógico proposto

| Entidade | Identidade e relações | Invariantes centrais |
|---|---|---|
| profiles | PK/FK `user_id → auth.users` | username único; exposição explícita |
| user_settings | PK/FK `user_id` | locale/tema válidos |
| consent_records | UUID; FK usuário | finalidade+versão+evento |
| categories | UUID; autorreferência opcional | slug único; sem ciclos |
| courses | UUID; FK owner/category | estado editorial; slug único |
| course_revisions | UUID; FK course | número único por curso; snapshot editorial |
| course_modules | UUID; FK revision | posição única por revisão |
| lessons | UUID; FK module | posição única por módulo; provider seguro |
| lesson_resources | UUID; FK lesson | HTTPS/tipo permitido |
| enrollments | UUID; FK user/course/revision | usuário+curso único |
| lesson_progress | UUID; FK enrollment/lesson | combinação única; conclusão própria |
| assessments | UUID; FK revision/lesson opcional | configuração/versão coerente |
| assessment_questions | UUID; FK assessment | tipo/pontuação/posição |
| assessment_options | UUID; FK question | gabarito protegido; posição única |
| assessment_attempts | UUID; FK assessment/enrollment | estado e número único |
| assessment_answers | UUID; FK attempt/question/option | uma resposta por questão no MVP |
| certification_requests | UUID; FK course/revision/requester | uma ativa por revisão/emissor |
| certification_decisions | UUID; FK request/decider | append-only; decisão justificada |
| certificates | UUID; FK enrollment/decision | código único; snapshot imutável |
| reports | UUID; FK reporter; alvo polimórfico controlado | categoria/estado; sem punição automática |
| moderation_actions | UUID; FK report/actor | append-only; ação/motivo |
| permissions | text PK | capacidade granular |
| user_permissions | UUID; FK user/permission/grantor | escopo/vigência; sem autoelevação |
| audit_logs | UUID; ator opcional | append-only, payload mínimo |

## Exclusão

`RESTRICT` é padrão para histórico. Estruturas apenas de draft sem dependências podem usar exclusão explícita/transacional; não se usa `ON DELETE CASCADE` sobre inscrições, progressos, tentativas, decisões, certificados, ações ou auditoria. Remoção de conta usa anonimização/soft delete conforme política aprovada.
