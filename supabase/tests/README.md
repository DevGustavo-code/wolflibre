# Testes de banco

Os testes pgTAP em `database/` são transacionais, sintéticos e independentes de produção. `001_schema.test.sql` valida objetos, constraints, índices, RLS, grants e funções. `002_authorization.test.sql` cria identidades efêmeras sem senha utilizável e alterna entre `anon`/`authenticated` para comprovar isolamento, mass assignment, progresso, permissões e estruturas bloqueadas.

Execute somente em stack local descartável:

```bash
supabase start --workdir .
supabase db reset --workdir .
supabase test db supabase/tests/database --workdir .
```

Nesta entrega os testes foram preparados, mas não executados: Docker não está disponível no ambiente principal.
