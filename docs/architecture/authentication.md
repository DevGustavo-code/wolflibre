# Arquitetura de autenticação

## Estado e escopo

A Sprint 3 implementa a fronteira de aplicação para RF-001/RF-002/RF-004, sem declarar esses requisitos integralmente homologados. Google OAuth continua sujeito à PD-001; termos/privacidade e perfil público continuam bloqueados por PD-002/PD-003. Não há senha, JWT próprio, papel aluno/professor ou privilégio derivado de `user_metadata`.

O recurso é opt-in por instalação: `VITE_GOOGLE_AUTH_ENABLED=true` somente após configuração OAuth e documentos aplicáveis. Sem essa flag ou sem URL/chave publicável, a aplicação continua pública e exibe estado fechado de indisponibilidade.

## Fluxo

```mermaid
sequenceDiagram
  actor V as Visitante
  participant SPA as React
  participant SA as Supabase Auth
  participant G as Google
  participant DB as PostgreSQL/RLS
  V->>SPA: Continuar com Google
  SPA->>SA: signInWithOAuth(google, callback exato)
  SA->>G: OAuth 2.0
  G-->>SA: callback do projeto Supabase
  SA-->>SPA: /auth/callback?code=...
  SPA->>SA: exchangeCodeForSession(code) (PKCE)
  SA-->>SPA: sessão
  SA->>DB: trigger cria profile/settings mínimos
  SPA->>DB: consulta perfil próprio sob RLS
```

O destino pós-login é guardado em `sessionStorage` e normalizado para caminho interno. A callback não aceita destino absoluto, não lê token manualmente e não registra tokens. `onAuthStateChange` e `getSession` centralizam restauração; o SDK cuida da renovação. Logout local limpa o cache privado do TanStack Query. Guardas de rota são UX; RLS/grants continuam sendo a autorização.

## Componentes

- `integrations/supabase/configuration.ts`: valida presença e protocolo da configuração pública;
- `integrations/supabase/client.ts`: cliente único com PKCE, persistência e auto refresh;
- `features/auth/services`: início OAuth, troca de código e retorno seguro;
- `AuthProvider`: estados initializing/unauthenticated/authenticated/expired/unavailable/error, subscription e logout;
- `ProtectedRoute`: falha fechada sem sessão/configuração;
- `features/profile`: schemas Zod, formulários React Hook Form e operações explicitamente projetadas.

Tipos de domínio usados pelo formulário não são apresentados como tipos gerados do banco. `database.types.ts` só poderá ser integrado após geração a partir de schema executado e validado.

## Operações de perfil

O cliente lê apenas o próprio perfil/configuração. Updates projetam `username`, `display_name` e `bio`, ou `locale` e `theme`; nunca enviam `user_id`, e-mail, permissões ou campos gerenciados pelo servidor. Avatar/upload e mudança de `is_public` não estão disponíveis por PD-003/PD-004. A proteção efetiva depende das políticas RLS ainda não executadas dinamicamente.
