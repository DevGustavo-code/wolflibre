# ADR 0001 — Fundação arquitetural

**Status:** aceito para a fundação  
**Contexto:** uma plataforma comunitária precisa ser simples de replicar, econômica e independente.  
**Decisão:** SPA React feature-based no Cloudflare Pages, backend Supabase protegido por RLS, configuração White Label em build time e uma instalação por banco. A publicação futura será comunitária, sem painel administrativo central.  
**Consequências:** deploy estático barato e separação clara; autorização precisa ser modelada no banco/servidor; personalizações exigem novo build; multitenancy fica fora do escopo.  
**Pendente:** modelo de dados, matriz de permissões, fluxo de certificação e moderação serão definidos após requisitos aprovados.
