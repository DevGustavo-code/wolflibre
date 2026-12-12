# Matriz de rastreabilidade

Cada RF possui descrição completa, ao menos uma regra, um critério e cenário verificável. A tabela agrega por domínio; o [plano](../testing/test-plan.md) define níveis de teste.

| Requisitos | Regras | Critérios | Casos de uso | Cenários prioritários |
|---|---|---|---|---|
| RF-001–RF-003 | RN-001–RN-005 | CA-001–CA-003 | CU-001 | CT-001–CT-004 |
| RF-004–RF-006 | RN-006–RN-012 | CA-004–CA-006 | CU-011 | CT-005–CT-008 |
| RF-007–RF-009 | RN-013–RN-019 | CA-007–CA-009 | CU-002 | CT-009–CT-012 |
| RF-010–RF-015 | RN-020–RN-036 | CA-010–CA-015 | CU-003, CU-004 | CT-013–CT-020 |
| RF-016–RF-017 | RN-037–RN-042 | CA-016–CA-017 | CU-005 | CT-021–CT-024 |
| RF-018–RF-020 | RN-043–RN-051 | CA-018–CA-020 | CU-006, CU-007 | CT-025–CT-030 |
| RF-021–RF-023 | RN-052–RN-064 | CA-021–CA-023 | CU-008, CU-009 | CT-031–CT-038 |
| RF-024–RF-026 | RN-065–RN-077 | CA-024–CA-026 | CU-010, CU-012 | CT-039–CT-046 |
| RF-027–RF-030 | RN-006–RN-009, RN-078–RN-081 | CA-027–CA-030 | CU-011, CU-012 | CT-047–CT-052 |

## Evidência da Sprint 3

RF-001/CA-001 possui Google OAuth/PKCE preservado e e-mail/senha implementado com SDK; confirmação/duplicidade continuam neutras. RF-002/CA-002 possui testes isolados de restauração, expiração, logout e cache. RF-003/CA-003 possui recuperação, redefinição e reenvio, sem homologação SMTP. RF-004/CA-004 possui contato privado, opt-in público e avatar por iniciais; CT-005/CT-006 e a migração 009 dependem de PostgreSQL/RLS executável. RF-005 está confirmado, mas cadastro segue bloqueado até textos oficiais, operador e contato serem configurados. RF-006 permanece pendente.

## Cobertura não funcional

RNF-001–RNF-004 e RNF-021/RNF-023 são cobertos por testes de banco, RLS, integração, segurança e revisão. RNF-005–RNF-007/RNF-022 por componentes, E2E, acessibilidade e desempenho. RNF-008–RNF-020/RNF-024 por CI, carga, instalação limpa, runbooks e revisão de release.
