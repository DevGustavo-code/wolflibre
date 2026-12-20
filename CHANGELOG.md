# Changelog

Todas as mudanças relevantes serão documentadas aqui. O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e o projeto pretende adotar [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [Não lançado]

### Adicionado

- Fundação tecnológica e documental inicial.
- Especificação da Sprint 1 com 30 requisitos funcionais, 24 requisitos não funcionais, 81 regras de negócio, 30 critérios de aceite e 12 casos de uso.
- Matriz de autorização, rotas, jornadas, contratos e ADR de fronteiras de confiança.
- Modelo relacional proposto com dicionário, diagrama ER e estratégia RLS; nenhuma migração foi aplicada.
- Modelo de ameaças, política de privacidade, moderação, licenciamento de conteúdo e operação sustentável.
- Plano com 52 cenários de teste, decisões pendentes e backlog das Sprints 2 a 10.
- Oito migrações SQL com 22 tabelas, constraints, índices, helpers, grants mínimos e 34 políticas RLS.
- Seed local sintético, 53 asserções pgTAP e workflow isolado de Database CI.
- Geração segura de tipos TypeScript, guia de migrações, backup/recuperação e ADR da fundação incremental.
- Script `npm run preview` e validação real do smoke E2E com Chromium headless.
- Módulo opt-in de autenticação Google/PKCE, sessão, callback, logout, guards, perfil próprio e preferências.
- Rotas funcionais de login, callback, perfil, configurações, termos e privacidade, com estado seguro sem Supabase.
- Guias de Google OAuth, arquitetura de autenticação, segurança de sessão e auditoria das 20 funções `SECURITY DEFINER`.
- Smoke E2E ampliado e geração de tipos PostgreSQL como artefato do Database CI.
- Decisões PD-001–PD-004 aprovadas e refletidas em requisitos, regras, aceite, autorização e rastreabilidade.
- Autenticação convencional por Supabase Auth: cadastro, confirmação/reenvio, login, recuperação e redefinição, preservando Google OAuth/PKCE.
- Migração incremental de dados cadastrais privados, perfil público opt-in, avatar por iniciais e guia SMTP White Label.
- Catálogo responsivo e internacionalizado, detalhes, inscrição idempotente e “Meus cursos”, protegidos por feature flag até homologação do banco.
- Lazy loading das rotas de identidade, catálogo, perfil e aprendizagem para reduzir o bundle inicial.

### Corrigido

- Alinhamento entre as instruções de E2E e os scripts disponíveis no frontend.

### Segurança

- Operações bloqueadas por decisões pendentes permanecem sem grants ou funções públicas.
- Gabaritos, tentativas, certificação, certificados e auditoria são negados por padrão aos clientes.
- RPC de consentimento permanece revogado até documentos oficiais; retorno OAuth/recovery usa callback exato, respostas sensíveis são neutras e cache privado é limpo no logout/troca de usuário.
