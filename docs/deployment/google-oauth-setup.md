# Configuração do Google OAuth

Google é uma das duas alternativas do MVP; e-mail/senha continua disponível quando configurado. Para o mesmo e-mail verificado, preserve a [vinculação oficial de identidades do Supabase](https://supabase.com/docs/guides/auth/auth-identity-linking): não implemente busca por e-mail, fusão de usuários ou associação manual no frontend. Foto e demais metadados Google não tornam o perfil público, não definem o avatar do MVP e nunca concedem permissões.

Guia operacional para o responsável por cada instalação. Não envie Client Secret, senha do banco ou chave privada por chat, issue ou repositório. Consulte também a documentação oficial do [Google no Supabase](https://supabase.com/docs/guides/auth/social-sign-in/auth-google) e de [URLs de redirecionamento](https://supabase.com/docs/guides/auth/redirect-urls), verificadas em 12/12/2026.

## Pré-condições de governança

Antes de habilitar cadastro público, decidir PD-001, identificar operador/contato e publicar termos/política versionados (PD-002). Enquanto isso, mantenha `VITE_GOOGLE_AUTH_ENABLED=false` e não conceda acesso público ao fluxo.

## Google Cloud

1. Entre no Google Cloud/Google Auth Platform com uma conta responsável pela instalação e crie ou selecione um projeto próprio.
2. Configure Branding/consent screen com nome, domínio e contatos reais autorizados da instalação.
3. Em Audience, escolha público interno/externo de acordo com a organização responsável; não presuma elegibilidade institucional.
4. Enquanto o app estiver em teste, cadastre somente usuários de teste autorizados. Não use contas reais em testes automatizados.
5. Em Clients, crie um OAuth Client ID do tipo **Web application**.
6. Em Authorized JavaScript origins, informe exatamente as origens do frontend local e de cada ambiente autorizado, sem caminhos.
7. Em Authorized redirect URIs, copie **exatamente** a callback exibida na página do provedor Google no painel Supabase da instalação. Não invente a URL nem use a rota SPA `/auth/callback` nesse campo: Google retorna primeiro ao Supabase.
8. Guarde Client ID/Secret no gerenciador do painel; nunca em `.env.local` do frontend ou Git.

## Supabase Auth

1. No projeto correto, abra Authentication → Providers → Google.
2. Habilite Google apenas após as pré-condições e informe Client ID/Secret diretamente no painel.
3. Em URL Configuration, defina Site URL como a origem oficial do frontend do ambiente.
4. Adicione Redirect URLs exatas para `<origem-autorizada>/auth/callback`, incluindo desenvolvimento e, futuramente, produção. Evite curingas amplos em produção.
5. Confirme que a callback fornecida pelo painel Supabase coincide com a cadastrada no Google.
6. Revise configurações de cadastro, sessão e e-mail; não habilite provedores alternativos sem decisão.

## Frontend e teste

Em `frontend/.env.local`, use somente valores públicos copiados de Settings/API:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_GOOGLE_AUTH_ENABLED=true
```

Variáveis `VITE_` são públicas no bundle. Reinicie o Vite, abra `/login`, conclua OAuth com usuário de teste e confirme retorno a `/auth/callback`, criação de perfil mínimo, `/profile`, atualização permitida e logout. Teste cancelamento, callback sem código, redirect adulterado e sessão expirada. Não teste contra o projeto remoto sem autorização explícita.

Para produção, repita a configuração com projeto/credenciais/URLs próprios, remova origens locais quando não necessárias e valide os documentos públicos. Login Google ainda não foi homologado no WolfLibre.
