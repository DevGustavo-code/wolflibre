# Banco de dados

O modelo PostgreSQL da Sprint 1 é uma proposta, ainda sem migrações. Consulte o [modelo conceitual](conceptual-model.md), [lógico](logical-model.md), [físico](physical-model.md), [diagrama ER](entity-relationship-diagram.md), [dicionário](data-dictionary.md) e [estratégia RLS](rls-strategy.md).

Futuras migrações deverão ser incrementais, revisáveis, idempotentes quando aplicável e acompanhadas por RLS e testes. Toda tabela exposta terá RLS habilitada; privilégios não dependerão da interface. Não versione dumps, dados pessoais ou backups reais. White Label usa bancos separados por instalação.
