# Desenvolvimento local

1. Instale Node 24 LTS (`nvm use`) e NPM.
2. Em `frontend/`, copie `.env.example` para `.env.local`; valores são opcionais nesta etapa.
3. Execute `npm ci` e `npm run dev`.
4. Antes de contribuir, execute lint, typecheck, testes e build.

Para E2E, crie `python3 -m venv .venv`, ative-o e instale `pip install -r tests/requirements.txt`. Inicie `npm run preview` após o build e rode `robot tests/e2e/suites` na raiz. Chrome/Chromium e driver compatível são necessários. Docker não é obrigatório.
