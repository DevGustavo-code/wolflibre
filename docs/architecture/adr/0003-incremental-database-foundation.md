# ADR 0003 — Fundação de banco incremental e operações bloqueadas

**Status:** aceito para a Sprint 2; segurança funcional ainda requer execução dos testes.  
**Contexto:** 24 entidades foram propostas, mas PD-009–PD-015/PD-020 bloqueiam regras definitivas.  
**Decisão:** implementar 22 estruturas normalizadas; omitir denúncias/ações até PD-020; criar avaliações e certificação com RLS sem grants de escrita; manter publicação, correção, emissão e grants privilegiados sem função pública. Usar `private` para helpers `SECURITY DEFINER` com `search_path` vazio e grants mínimos.  
**Consequências:** identidade, rascunhos, leitura controlada, inscrições e progresso podem evoluir com integridade; operações indecisas falham fechadas. Algumas tabelas existem antes da UI para estabilizar FKs, mas permanecem inacessíveis.  
**Alternativas rejeitadas:** implementar defaults arbitrários; `is_admin`; liberar `service_role`; criar reports polimórficos sem PD-020; tipos TypeScript manuais.  
**Revisão:** após aprovação das PDs e execução real de migrações/RLS em CI/local.
