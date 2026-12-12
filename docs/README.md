# Documentação do WolfLibre

Este índice é a entrada oficial da documentação. Estados usados: **Confirmado** (decisão já fornecida), **Proposto** (solução recomendada, ainda revisável), **Pendente de aprovação** e **Fora do escopo**.

## Projeto e planejamento

- [Proposta](project/project-proposal.md), [escopo](project/project-scope.md) e [princípios](project/project-principles.md)
- [Backlog de desenvolvimento](project/development-backlog.md)
- [Decisões pendentes](project/pending-decisions.md)

## Requisitos

- [Requisitos funcionais](requirements/functional-requirements.md)
- [Requisitos não funcionais](requirements/non-functional-requirements.md)
- [Regras de negócio](requirements/business-rules.md)
- [Casos de uso](requirements/use-cases.md)
- [Critérios de aceite](requirements/acceptance-criteria.md)
- [Rastreabilidade](requirements/requirements-traceability.md)

## Arquitetura, dados e segurança

- [Visão do sistema](architecture/system-overview.md), [autorização](architecture/authorization-matrix.md), [rotas](architecture/application-routes.md), [jornadas](architecture/user-journeys.md) e [contratos](architecture/integration-contracts.md)
- [Modelo conceitual](database/conceptual-model.md), [lógico](database/logical-model.md), [físico](database/physical-model.md), [ER](database/entity-relationship-diagram.md), [dicionário](database/data-dictionary.md) e [RLS](database/rls-strategy.md)
- [Modelo de ameaças](security/threat-model.md) e [privacidade/retenção](security/privacy-and-retention.md)

## Governança, testes e operação

- [Certificação](governance/certification-policy.md), [moderação](governance/moderation-policy.md) e [licenciamento de conteúdo](governance/content-licensing.md)
- [Plano de testes](testing/test-plan.md) e [cenários](testing/test-scenarios.md)
- [Operação sustentável](deployment/sustainable-operation.md)

Os documentos desta Sprint 1 são especificação; não indicam funcionalidade implementada. Decisões propostas só se tornam confirmadas após registro explícito em [decisões pendentes](project/pending-decisions.md) e, quando arquiteturais, em ADR.
