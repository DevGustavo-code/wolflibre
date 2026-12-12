# Configuração SMTP White Label

## Por que configurar

Uma instalação com cadastro convencional precisa de SMTP para confirmação de e-mail, recuperação/redefinição, reenvio e notificações de segurança. O servidor padrão do Supabase serve apenas para exploração: atualmente restringe destinatários a endereços autorizados da organização e aplica limite baixo. Consulte sempre a [documentação oficial de SMTP](https://supabase.com/docs/guides/auth/auth-smtp) e os [limites de Auth](https://supabase.com/docs/guides/auth/rate-limits) na data da implantação.

## Procedimento

1. Escolha um provedor SMTP compatível com o orçamento e a região. Provedores que anunciam modalidade gratuita podem mudar franquias; confirme termos, privacidade, reputação e limites atuais antes de escolher.
2. Crie domínio/subdomínio de envio da própria instalação e configure SPF, DKIM e, quando possível, DMARC conforme o provedor.
3. No painel Supabase, abra Authentication → SMTP Settings e informe host, porta, usuário, senha, remetente e nome de remetente. Nunca envie essas credenciais pelo chat ou as versione.
4. Configure Site URL e cada Redirect URL exata para `/verify-email` e `/reset-password`, sem wildcard amplo em produção.
5. Personalize no Supabase os templates de confirmação, recuperação, troca de e-mail e notificações de segurança. Use nome, cores, contato e links da instalação; não fixe WolfLibre, instituição ou mantenedor.
6. Configure rate limits, proteção contra abuso/CAPTCHA quando adotada e monitore rejeições, bounces e reputação sem registrar conteúdo sensível.
7. Teste primeiro com endereços sintéticos/controlados. Para ambiente local descartável, use o capturador de e-mail oferecido pelo Supabase local; não envie mensagens reais a terceiros.

Templates devem indicar motivo, validade/uso único do link, contato da instalação e orientação para ignorar mensagem não solicitada. Não inclua senha, token em logs ou dados além do necessário. O cadastro público só deve ser habilitado depois do teste de entrega e da configuração de operador, contato, termos e privacidade.

## Estado

Nenhum provedor foi contratado ou configurado pelo repositório. Entrega, reputação e fluxos reais permanecem pendentes de homologação por cada instalação.
