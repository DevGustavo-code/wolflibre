# WolfLibre

> Conhecimento livre. Código aberto.

[![Licença: AGPL v3](https://img.shields.io/badge/Licen%C3%A7a-AGPL%20v3-blue.svg)](LICENSE)
[![Status: em desenvolvimento](https://img.shields.io/badge/status-em%20desenvolvimento-orange)](ROADMAP.md)

WolfLibre é a fundação de uma plataforma educacional gratuita, colaborativa, open source e White Label. Pessoas autenticadas poderão aprender e publicar cursos sem separação obrigatória entre aluno e criador. A Sprint 3 implementa o módulo de identidade de forma opt-in; cursos e demais funcionalidades de negócio ainda não estão implementados.

## Objetivos e diferenciais

- educação gratuita e publicação comunitária;
- instalações independentes, personalizáveis e sem vínculo institucional permanente;
- segurança por padrão, acessibilidade, responsividade e internacionalização;
- continuidade do software mesmo após eventual encerramento da hospedagem original;
- ausência de monetização e de painel administrativo tradicional no escopo inicial.

## Stack e arquitetura

Frontend React/TypeScript strict com Vite, Tailwind CSS, shadcn/ui, React Router, TanStack Query, React Hook Form, Zod e i18next. Backend previsto em Supabase/PostgreSQL, com Auth, RLS, Storage e Edge Functions. A arquitetura é feature-based; cada instalação utiliza configuração, credenciais e banco próprios. Comece pelo [índice da documentação](docs/README.md), pela [especificação funcional](docs/requirements/functional-requirements.md) e pelas [decisões pendentes](docs/project/pending-decisions.md).

## Pré-requisitos

- Node.js 24 LTS e NPM (veja `.nvmrc`);
- Python 3.12+ apenas para testes E2E;
- Chromium/Chrome e ChromeDriver com versões compatíveis para o smoke E2E;
- projeto Supabase opcional nesta fase.

## Instalação e execução

```bash
cd frontend
npm ci
cp .env.example .env.local
npm run dev
```

As variáveis podem permanecer vazias para a página provisória. Variáveis `VITE_` são públicas no bundle.

Para preparar autenticação, siga [Supabase](docs/deployment/supabase-setup.md), [Google OAuth](docs/deployment/google-oauth-setup.md) e [SMTP](docs/deployment/smtp-setup.md). Mantenha as flags de autenticação desativadas até configurar provedor, redirects, operador, contato e documentos oficiais. Nunca coloque Client Secret ou senha SMTP no frontend.

## Validação

```bash
cd frontend
npm run lint
npm run typecheck
npm test
npm run build
```

Para o smoke E2E, crie um ambiente virtual na raiz e instale `tests/requirements.txt`. Execute `npm run build && npm run preview` em `frontend/` e, em outro terminal na raiz, execute `.venv/bin/robot tests/e2e/suites`. O teste foi validado com Chromium/ChromeDriver 158 em modo headless.

## White Label

Personalize `frontend/src/config/platform.config.ts`, `features.config.ts`, `styles/theme.css` e `public/branding/`. Atualize sempre a URL do código-fonte da instalação, conforme a AGPL-3.0. White Label não implica multitenancy.

## Contribuição, roadmap e licença

Leia [CONTRIBUTING.md](CONTRIBUTING.md), o [ROADMAP.md](ROADMAP.md) e o [Código de Conduta](CODE_OF_CONDUCT.md). Vulnerabilidades seguem [SECURITY.md](SECURITY.md). O projeto é licenciado sob a [GNU AGPL-3.0](LICENSE).

## Banco local

A Sprint 2 adicionou migrações, seed sintético e testes pgTAP. Em ambiente descartável com Docker:

```bash
frontend/node_modules/.bin/supabase start --workdir .
frontend/node_modules/.bin/supabase db reset --workdir .
frontend/node_modules/.bin/supabase test db supabase/tests/database --workdir .
```

Nenhum projeto remoto é necessário. Consulte [migrações e validação](docs/database/migrations-and-validation.md).

**Status:** identidade está implementada e validada isoladamente. A interface da Sprint 4 prepara catálogo, detalhes, inscrição gratuita e “Meus cursos” com TanStack Query, lazy loading e estado seguro, mas `VITE_COURSE_CATALOG_ENABLED` permanece falso: o Database CI aplica/linta as migrações, porém ainda falha no pgTAP e não gera os tipos. Não habilite integração real até corrigir e validar o banco.
