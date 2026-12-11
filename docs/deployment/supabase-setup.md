# Configuração do Supabase

Crie manualmente projetos separados para desenvolvimento e produção. Em cada instalação, copie a URL e a chave **publicável** para `.env.local`; nunca exponha `service_role`. A página inicial funciona sem essas variáveis.

Use `npx supabase start` apenas para desenvolvimento local opcional (requer runtime compatível), `npx supabase migration new <name>` para criar migração e `npx supabase db reset` somente no banco local descartável. Para ambientes remotos, vinculação, `db push` e deploy de funções exigem revisão e autorização explícita.

Edge Functions futuras serão implantadas por ambiente com segredos configurados no provedor, não no Git. Backups devem usar recursos e procedimentos testados do provedor: criptografar, restringir acesso, registrar restauração e nunca versionar artefatos. Frequência, retenção, RPO/RTO, provedores de login e URLs de redirecionamento permanecem pendentes.
