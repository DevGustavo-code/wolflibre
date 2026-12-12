# Estratégia de testes

Testes unitários validam configuração e funções; React Testing Library valida comportamento acessível de componentes; integrações futuras verificam contratos com fronteiras isoladas; Robot Framework/Selenium valida poucas jornadas críticas no navegador. Políticas RLS exigirão testes próprios antes de exposição de tabelas.

CI executa lint, typecheck, Vitest e build em cada pull request/push relevante. E2E inicial é manual porque depende de navegador disponível. Testes não usam produção, credenciais reais nem dados pessoais. Metas de cobertura e matriz de navegadores são decisões pendentes; cobertura não substitui qualidade dos cenários.

A Sprint 1 detalha essa abordagem no [plano de testes](test-plan.md), nos [52 cenários](test-scenarios.md) e na [matriz de rastreabilidade](../requirements/requirements-traceability.md).
