# Arquitetura de autenticação

## Escopo aprovado

PD-001 aprova dois métodos no MVP: Google OAuth com PKCE e e-mail/senha, ambos exclusivamente pelo Supabase Auth e compartilhando `auth.users`, sessão, perfil, RLS e permissões. O telefone é contato privado configuravelmente obrigatório, nunca identificador de login. Senhas, hashes e tokens não pertencem às tabelas WolfLibre.

O recurso é opt-in por instalação. `VITE_AUTHENTICATION_ENABLED`, `VITE_GOOGLE_AUTH_ENABLED` e `VITE_PASSWORD_AUTH_ENABLED` controlam a interface, mas não substituem a configuração do provedor. Cadastro convencional também exige operador, contato, URLs e versões oficiais de termos/privacidade. Ausência de qualquer item falha fechada.

## Fluxos

```mermaid
flowchart LR
  V[Visitante] --> M{Método}
  M -->|Google| O[signInWithOAuth + PKCE]
  O --> C[callback e troca do code]
  M -->|E-mail| S[signUp + confirmação]
  S --> L[signInWithPassword]
  C --> I[auth.users]
  L --> I
  I --> P[perfil público privado por padrão]
  I --> D[dados cadastrais privados]
```

Recuperação usa `resetPasswordForEmail`; `/reset-password` só aceita código PKCE válido ou uma sessão marcada localmente como recovery, chama `updateUser` e encerra a sessão. Reenvio usa `resend`. Respostas de cadastro, recuperação e reenvio são neutras para reduzir enumeração. Limites efetivos devem ser configurados no Supabase.

O SDK centraliza restauração, renovação, eventos e logout. Tokens não são copiados para armazenamento próprio nem logs. O destino pós-login é `sessionStorage` e aceita somente caminho interno. Guardas de rota são UX; RLS/grants autorizam dados.

## Identidades coincidentes

O projeto usa o [comportamento oficial de vinculação de identidades](https://supabase.com/docs/guides/auth/auth-identity-linking) do Supabase para identidades com o mesmo e-mail verificado. Não compara e-mails nem funde usuários por conta própria. Vinculação manual permanece fora do escopo; metadados OAuth/cadastro nunca concedem privilégios.

## Perfil e privacidade

`profiles` contém somente campos candidatos à projeção pública e nasce com `is_public=false`. `user_private_profiles` contém nome completo e telefone, com RLS de próprio usuário e grants por coluna. E-mail permanece no Auth. O cliente seleciona colunas explicitamente. No MVP, `avatar_url` não tem grants e a interface deriva iniciais do nome usando tokens White Label; nenhuma foto Google é importada.

## Estado de validação

Serviços, formulários e sessões possuem testes isolados. Google, SMTP, confirmação real, operações reais de perfil, migração 009 e RLS com usuários distintos não estão homologados sem ambiente Supabase descartável/autorizado.
