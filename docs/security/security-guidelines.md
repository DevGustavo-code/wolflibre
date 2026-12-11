# Diretrizes de segurança

- trate repositório e bundle como públicos; `VITE_` nunca contém segredo;
- use apenas chave publicável no frontend e jamais `service_role`;
- valide dados no cliente por usabilidade e novamente na fronteira confiável;
- autorize com RLS/servidor, menor privilégio e negação por padrão;
- separe desenvolvimento, homologação e produção;
- proteja Edge Functions contra autenticação ausente, abuso e vazamento em logs;
- fixe dependências, revise alertas e mantenha CI;
- minimize dados pessoais, defina retenção e faça modelagem de ameaças antes do banco.

Autenticação, matriz de acesso, políticas RLS, resposta a incidentes e requisitos de privacidade permanecem pendentes.
