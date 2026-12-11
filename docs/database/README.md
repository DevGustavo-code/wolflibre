# Banco de dados

O modelo PostgreSQL ainda não foi definido. Futuras migrações deverão ser incrementais, revisáveis, idempotentes quando aplicável e acompanhadas por políticas RLS e testes. Toda tabela exposta terá RLS habilitada; privilégios não dependerão da interface. Não versione dumps, dados pessoais ou backups reais. White Label usa bancos separados por instalação.
