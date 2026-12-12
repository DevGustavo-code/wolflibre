# WolfLibre

> Conhecimento livre. Código aberto.

[![Licença: AGPL v3](https://img.shields.io/badge/Licen%C3%A7a-AGPL%20v3-blue.svg)](LICENSE)
[![Status: em desenvolvimento](https://img.shields.io/badge/status-em%20desenvolvimento-orange)](ROADMAP.md)

WolfLibre é a fundação de uma plataforma educacional gratuita, colaborativa, open source e White Label. Pessoas autenticadas poderão aprender e publicar cursos sem separação obrigatória entre aluno e criador. A fundação técnica e a especificação da Sprint 1 estão documentadas; as funcionalidades de negócio ainda não estão implementadas.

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
- projeto Supabase opcional nesta fase.

## Instalação e execução

```bash
cd frontend
npm ci
cp .env.example .env.local
npm run dev
```

As variáveis podem permanecer vazias para a página provisória. Variáveis `VITE_` são públicas no bundle.

## Validação

```bash
cd frontend
npm run lint
npm run typecheck
npm test
npm run build
```

Para o smoke E2E, crie um ambiente virtual, instale `tests/requirements.txt`, execute `npm run build && npm run preview` e, em outro terminal, execute `robot ../tests/e2e/suites` a partir de `frontend/`.

## White Label

Personalize `frontend/src/config/platform.config.ts`, `features.config.ts`, `styles/theme.css` e `public/branding/`. Atualize sempre a URL do código-fonte da instalação, conforme a AGPL-3.0. White Label não implica multitenancy.

## Contribuição, roadmap e licença

Leia [CONTRIBUTING.md](CONTRIBUTING.md), o [ROADMAP.md](ROADMAP.md) e o [Código de Conduta](CODE_OF_CONDUCT.md). Vulnerabilidades seguem [SECURITY.md](SECURITY.md). O projeto é licenciado sob a [GNU AGPL-3.0](LICENSE).

**Status:** Sprint 1 especificada; autenticação, banco de negócio, cursos, avaliações, certificados e moderação ainda não estão implementados. A próxima etapa proposta é a Sprint 2: migrações locais, constraints, RLS e testes de banco após aprovação das decisões bloqueadoras.
