# Cloudflare Pages

Configuração proposta, ainda não aplicada remotamente: diretório raiz `frontend`, comando `npm ci && npm run build`, saída `frontend/dist` (ou `dist` quando a raiz de build for `frontend`) e Node 24. Defina variáveis `VITE_` por ambiente, lembrando que serão públicas.

Configure fallback SPA para `index.html`, cabeçalhos de segurança e previews sem credenciais de produção após validar requisitos. Não há deploy automático nesta etapa. Domínio, políticas CSP definitivas e promoção entre ambientes são decisões pendentes.
