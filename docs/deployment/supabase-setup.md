# Configuração do Supabase

Crie manualmente projetos separados para desenvolvimento e produção. Em cada instalação, copie a URL e a chave **publicável** para `.env.local`; nunca exponha `service_role`. A página inicial funciona sem essas variáveis.

O projeto remoto de desenvolvimento informado (`wolflibre-teste`) não foi vinculado nem acessado por esta implementação. Sua existência não autoriza `supabase link`, migrações, leitura de dados ou testes. Para autenticação convencional, habilite confirmação de e-mail, URLs exatas de `/verify-email` e `/reset-password`, SMTP e rate limits antes de ativar as flags; siga o [guia SMTP](smtp-setup.md). `VITE_PUBLIC_REGISTRATION_ENABLED` só pode ser `true` após operador, contato, documentos oficiais e registro confiável dos aceites estarem operacionais. Para Google, siga [Google OAuth](google-oauth-setup.md). Variáveis `VITE_` são públicas no JavaScript.

Use a CLI fixada em `frontend` e trabalhe a partir da raiz:

```bash
frontend/node_modules/.bin/supabase start --workdir .
frontend/node_modules/.bin/supabase db reset --workdir .
frontend/node_modules/.bin/supabase db lint --level error --fail-on error --workdir .
frontend/node_modules/.bin/supabase test db supabase/tests/database --workdir .
```

Esses comandos são somente para stack local descartável e exigem Docker. `supabase migration new <name>` cria migração incremental. Para ambientes remotos, vinculação, `db push` e deploy exigem revisão e autorização explícita.

Edge Functions futuras serão implantadas por ambiente com segredos configurados no provedor, não no Git. Backups devem usar recursos e procedimentos testados do provedor: criptografar, restringir acesso, registrar restauração e nunca versionar artefatos. Frequência, retenção, RPO/RTO, provedores de login e URLs de redirecionamento permanecem pendentes.

A Sprint 3 também não vinculou projeto, não executou migração remota e não criou tipos TypeScript manualmente. Database CI foi preparado para publicar `database.types.ts` como artefato após banco/lint/pgTAP passarem, sem commit automático. Consulte [migrações e validação](../database/migrations-and-validation.md), [Google OAuth](google-oauth-setup.md) e [backup/recuperação](backup-recovery.md).
