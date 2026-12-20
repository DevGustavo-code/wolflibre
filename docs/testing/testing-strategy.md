# Estratégia de testes

Testes unitários validam configuração e funções; React Testing Library valida comportamento acessível de componentes; integrações futuras verificam contratos com fronteiras isoladas; Robot Framework/Selenium valida poucas jornadas críticas no navegador. Políticas RLS exigirão testes próprios antes de exposição de tabelas.

CI executa lint, typecheck, Vitest e build em cada pull request/push relevante. O E2E inicial permanece manual, mas seu smoke foi executado com sucesso em Chromium 158 headless e ChromeDriver compatível em 12/12/2026. Testes não usam produção, credenciais reais nem dados pessoais. Metas de cobertura e matriz de navegadores são decisões pendentes; uma execução em Chromium não equivale à matriz definida. Cobertura não substitui qualidade dos cenários.

A Sprint 1 detalha essa abordagem no [plano de testes](test-plan.md), nos [52 cenários](test-scenarios.md) e na [matriz de rastreabilidade](../requirements/requirements-traceability.md).
