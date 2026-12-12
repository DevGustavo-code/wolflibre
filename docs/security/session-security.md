# Segurança de sessão

## Controles implementados

- OAuth via SDK oficial e PKCE; nenhuma criptografia manual;
- callback exata `/auth/callback` e allowlist a configurar no Supabase;
- retorno pós-login restrito a caminho da mesma origem, bloqueando `//`, esquemas e barras invertidas;
- tokens mantidos exclusivamente pelo Supabase JS; não são duplicados em estado persistente nem logs;
- recuperação inicial por `getSession` e eventos por `onAuthStateChange`, com unsubscribe no unmount;
- renovação automática delegada ao SDK; falha de restauração fecha a sessão e limpa cache;
- logout local pelo SDK e limpeza do cache privado; troca de usuário também limpa cache;
- guards não concedem autorização: toda consulta depende de grants/RLS;
- dados OAuth editáveis (`user_metadata`) não concedem permissão e são ignorados pelo trigger de identidade.

## Riscos residuais

- Login Google real não foi executado; erros de painel, consent screen, redirects e política do provedor continuam possíveis.
- RLS de perfil não foi testada contra PostgreSQL executável; testes pgTAP estão preparados, não comprovados.
- `localStorage` usado internamente pelo SDK é acessível a JavaScript da origem; prevenir XSS continua crítico. Não há `dangerouslySetInnerHTML` no módulo.
- CSP deve permitir os endpoints efetivamente configurados de Supabase/Google. Ela será fechada após Cloudflare/URLs de produção serem definidos, sem curingas amplos.
- Logout local encerra o contexto deste navegador; política de logout global/revogação de todas as sessões é decisão operacional futura.
- Múltiplas abas dependem dos mecanismos suportados pelo SDK/storage do navegador e precisam de teste de integração real.

Não registrar sessão, access token, refresh token, código OAuth, e-mail ou payload de identidade em observabilidade. Mensagens ao usuário permanecem neutras.
