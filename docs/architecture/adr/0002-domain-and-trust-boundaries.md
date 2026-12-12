# ADR 0002 — Domínio, versionamento e fronteiras de confiança

**Status:** proposto; requer aprovação antes das migrações.  
**Contexto:** publicação aberta, aprendizagem, avaliações e certificação possuem níveis diferentes de confiança e histórico.  
**Decisão proposta:** separar estado editorial, moderação e certificação; proteger propriedade por RLS; corrigir avaliações e emitir certificados somente em função confiável; preservar revisões/snapshots para conclusões, decisões e certificados; modelar permissões pequenas em vez de administrador universal.  
**Consequências:** reduz escalonamento e alterações retroativas, mas adiciona tabelas de revisão/snapshot e processos transacionais. Cursos comunitários continuam publicáveis sem aprovação.  
**Alternativas rejeitadas:** autorização apenas na UI; `service_role` genérico; campo `is_admin`; sobrescrever certificado/resultado histórico; armazenar iframe do usuário.  
**Pendências:** granularidade inicial de revisões, política de acesso a curso despublicado e autoridade de bootstrap.
