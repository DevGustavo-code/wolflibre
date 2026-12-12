# Banco de dados

O modelo PostgreSQL foi parcialmente materializado em nove migrações incrementais. Consulte o [modelo conceitual](conceptual-model.md), [lógico](logical-model.md), [físico](physical-model.md), [diagrama ER](entity-relationship-diagram.md), [dicionário](data-dictionary.md), [estratégia RLS](rls-strategy.md) e o [guia de migrações/validação](migrations-and-validation.md).

Futuras migrações deverão ser incrementais, revisáveis, idempotentes quando aplicável e acompanhadas por RLS e testes. Toda tabela exposta terá RLS habilitada; privilégios não dependerão da interface. Não versione dumps, dados pessoais ou backups reais. White Label usa bancos separados por instalação.

## Estado da Sprint 2

- **Implementadas:** 23 tabelas; identidade com contato privado separado, conteúdo, aprendizagem, estruturas bloqueadas de avaliação/certificação, permissões e auditoria.
- **Pendentes:** `reports` e `moderation_actions` (PD-020).
- **Bloqueadas por padrão:** publicação/transições, tentativas/correção, certificação/emissão, grants privilegiados e auditoria por clientes.
- **Validação:** estrutura e segurança passaram por verificador estático; execução das migrações e pgTAP depende de Docker/CI e ainda não foi comprovada.
