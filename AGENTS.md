# Instruções permanentes para agentes

## Contexto e princípios

WolfLibre é uma plataforma educacional gratuita, colaborativa, open source, AGPL-3.0 e White Label. Uma conta poderá aprender e criar; publicação comunitária não terá aprovação prévia geral. Certificação institucional e segurança exigirão autorização específica. Não introduza painel administrativo tradicional, monetização, multitenancy nem dependência permanente de instituição ou criadores.

## Stack aprovada

Use React, TypeScript strict, Vite, Tailwind CSS, shadcn/ui, Lucide, React Router, TanStack Query, React Hook Form, Zod e i18next; Supabase/PostgreSQL/Auth/RLS/Edge Functions/Storage; Node 24 LTS, NPM, Vitest/RTL e Robot Framework/SeleniumLibrary. Não substitua ou adicione dependências sem justificativa e autorização quando houver mudança de stack. `pdf-lib` só será instalada quando certificados forem implementados.

## Arquitetura e convenções

Consulte `docs/` antes de implementar. Organize por feature, mantenha dependências direcionais e evite abstrações prematuras. Código, nomes e caminhos em inglês; documentação em português brasileiro; UTF-8, LF, TypeScript strict, Conventional Commits e SemVer. Identidade fica em `config/`, tokens em `styles/theme.css` e ativos em `public/branding`; nunca espalhe marca por componentes. Cada instalação tem banco e credenciais próprios.

Identificadores RF, RNF, RN, CU, CA, CT e PD são permanentes: não reutilize nem renumere. Antes de implementar, confirme o estado do requisito e as decisões em `docs/project/pending-decisions.md`; uma proposta não é uma decisão aprovada. Mudanças de domínio devem atualizar rastreabilidade, testes e ADR quando aplicável.

PD-001–PD-004 estão aprovadas: o MVP usa Google OAuth e e-mail/senha pelo Supabase Auth; cadastro exige configuração jurídica por instalação; perfil é privado por padrão com publicação voluntária somente de nome de exibição/biografia/iniciais; nome completo, e-mail e telefone são privados; não há foto/avatar externo no MVP.

## Segurança e dados

Todo código é público. Nunca versione credenciais, dados pessoais, dumps ou chaves secretas/service_role no frontend. Variáveis `VITE_` são públicas. Valide entradas, autorize no servidor, aplique menor privilégio e RLS. Separe ambientes e jamais acesse produção ou execute migrações remotas sem autorização explícita.

## Qualidade e documentação

Para mudanças no frontend, execute `npm run lint`, `npm run typecheck`, `npm test` e `npm run build` em `frontend/`. Adicione testes proporcionais e atualize documentação, ADR, roadmap e changelog quando aplicável. E2E não substitui testes menores. Não declare testes aprovados sem executá-los.

## Restrições operacionais

Preserve integralmente `LICENSE` e a AGPL-3.0. Não faça commits ou push automáticos, não use comandos destrutivos, não descarte alterações locais, não altere configurações globais e não instale com sudo. Trabalhe em `develop` ou branch de funcionalidade, nunca diretamente em `main`.
