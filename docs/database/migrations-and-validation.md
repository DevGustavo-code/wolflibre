# Migrações, validação e tipos

## Nova instalação

1. Instale dependências do frontend para obter Supabase CLI 3.6.0.
2. Garanta Docker compatível, sem usar projeto remoto.
3. Na raiz, execute `supabase start --workdir .`.
4. Reconstrua com `supabase db reset --workdir .`; migrações e `seed.sql` serão aplicados.
5. Execute `supabase db lint --level error --fail-on error --workdir .`.
6. Execute `supabase test db supabase/tests/database --workdir .`.
7. Encerre com `supabase stop --no-backup --workdir .` quando a stack for descartável.

O seed cria apenas duas categorias inativas e explicitamente fictícias. Identidades/cursos/alunos são fixtures transacionais dos testes; nenhuma permissão é concedida pelo seed.

## Versionamento SQL

Arquivos usam timestamp único de 14 dígitos e dependências crescentes. Migração compartilhada não é reescrita: correções recebem nova migração. SQL deve qualificar schemas, nomear constraints, negar acesso por padrão e atualizar testes/documentação.

## Validação RLS

Os testes alternam roles e claims JWT para anon, Alice, Bob, certificador e moderador. Um teste como superusuário apenas prepara fixtures e nunca substitui verificações sob roles reais. Antes de ambiente remoto, `db reset`, lint e pgTAP devem passar integralmente em stack descartável.

## Tipos TypeScript

Após banco local validado:

```bash
cd frontend
npm run types:database
```

O script gera `database.types.ts` em arquivo temporário e só substitui o destino em caso de sucesso. Nenhum tipo foi fabricado manualmente; a geração está pendente porque não há banco local executável.

Database CI gera o mesmo tipo após reset/lint/pgTAP e o disponibiliza como artefato `database-types` por sete dias. O artefato deve ser revisado e copiado conscientemente; nenhum workflow faz commit. A migração `008_identity_hardening` bloqueia `record_consent` até documentos oficiais e procedimento confiável estarem configurados; a migração 009 adiciona dados cadastrais privados sem reescrever histórico.
