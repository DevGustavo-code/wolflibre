# Desenvolvimento local

1. Instale Node 24 LTS (`nvm use`) e NPM.
2. Em `frontend/`, copie `.env.example` para `.env.local`; valores são opcionais nesta etapa.
3. Execute `npm ci` e `npm run dev`.
4. Antes de contribuir, execute lint, typecheck, testes e build.

Para E2E, crie `python3 -m venv .venv`, ative-o e instale `pip install -r tests/requirements.txt`. Após `npm run build`, inicie `npm run preview` em `frontend/`; em outro terminal na raiz, rode `.venv/bin/robot tests/e2e/suites`. Chrome/Chromium e ChromeDriver devem ter versões compatíveis. A combinação Chromium/ChromeDriver 158.0.8127.107 foi validada em modo headless; o servidor e o driver precisam poder abrir portas locais. Docker não é obrigatório para o frontend/E2E.
