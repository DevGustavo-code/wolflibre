# Guia do desenvolvedor

Leia `AGENTS.md`, requisitos e ADRs. Trabalhe a partir de `develop`, em branch pequena. Código e nomes ficam em inglês; documentação em português. Mantenha regras dentro da feature, use imports `@/`, valide limites com Zod e não crie abstração antes de uso real.

Comandos principais em `frontend/`: `npm run dev`, `lint`, `typecheck`, `test`, `build`, `format:check`. Use Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `chore:`). Mudanças públicas relevantes atualizam documentação e changelog; decisões duradouras recebem ADR. Nunca faça commit de `.env`, dados ou artefatos.
