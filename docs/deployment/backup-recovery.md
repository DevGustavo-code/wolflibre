# Backup, recuperação e portabilidade

RPO, RTO e retenção continuam pendentes em PD-012/PD-014. Este é um procedimento técnico proposto, não autorização para acessar produção.

## Exportação

- exporte schema/migrações separadamente dos dados;
- use ferramenta oficial/`pg_dump` compatível somente com credenciais fornecidas ao operador autorizado;
- exclua segredos de Auth e arquivos não necessários; criptografe dados pessoais em repouso e trânsito;
- armazene fora do repositório público, com acesso mínimo, inventário e expiração;
- registre versão PostgreSQL, migração aplicada, objetos Storage e hashes dos artefatos.

## Restauração

1. crie ambiente isolado e vazio;
2. aplique migrações da versão correspondente;
3. restaure dados e Storage pela ordem documentada;
4. valide FKs, contagens, RLS, funções e testes de autorização com identidades sintéticas;
5. nunca aponte frontend público antes da revisão;
6. destrua cópias temporárias conforme política.

## Portabilidade

Migrações PostgreSQL, manifestos de Storage e exportações documentadas permitem mover uma instalação sem vincular usuários ou dados a outra. Não versionar dumps reais (`*.dump`, `*.sql.gz`, `backups/`). Um ensaio real e política de chaves/retorno ao serviço permanecem pendentes.
