# Migrações da Sprint 2

As migrações são incrementais e imutáveis após aplicação compartilhada:

1. `20261212000100_foundation.sql` — extensão, schema privado, tipos e trigger utilitário;
2. `20261212000200_identity.sql` — perfis, configurações, consentimentos e trigger Auth mínimo;
3. `20261212000300_content.sql` — categorias, cursos, revisões, módulos, aulas e recursos;
4. `20261212000400_learning.sql` — inscrições, progresso e integridade aula–revisão;
5. `20261212000500_assessments.sql` — estruturas bloqueadas de avaliação e integridade relacional;
6. `20261212000600_governance_foundation.sql` — certificação bloqueada, permissões e auditoria;
7. `20261212000700_authorization.sql` — helpers, grants e RLS;
8. `20261212000800_identity_hardening.sql` — bloqueio incremental do RPC de consentimento enquanto PD-002 estiver pendente.

`reports` e `moderation_actions` não foram criadas por PD-020. Publicação, correção, certificação, emissão e concessão de privilégios não possuem API executável enquanto suas decisões estiverem pendentes.

Nunca edite uma migração já aplicada em ambiente compartilhado. Crie um novo timestamp. Não execute `db push` ou vincule projeto remoto sem autorização explícita.
