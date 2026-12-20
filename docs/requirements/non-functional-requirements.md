# Requisitos não funcionais

Metas são objetivos técnicos para uma instalação de referência, não garantias absolutas dos serviços gratuitos.

| ID | Categoria e requisito mensurável | Prioridade | Estado | Verificação |
|---|---|---|---|---|
| RNF-001 | **Segurança:** negar por padrão; 100% das tabelas expostas com RLS e testes positivos/negativos antes do deploy. | Must | Confirmado | CI de banco |
| RNF-002 | **Segurança:** nenhum segredo no bundle/repositório; varredura automática e revisão de `.env`. | Must | Confirmado | Secret scan |
| RNF-003 | **Segurança:** operações críticas em função confiável, validação server-side e auditoria. | Must | Confirmado | Integração/RLS |
| RNF-004 | **Privacidade:** coletar apenas dados necessários, documentar finalidade/retenção e permitir solicitação do titular. | Must | Proposto | Revisão jurídica |
| RNF-005 | **Acessibilidade:** fluxos críticos devem atender WCAG 2.2 AA, teclado, foco, nomes acessíveis e contraste. | Must | Proposto | axe + manual |
| RNF-006 | **Responsividade:** operar de 320 px a telas grandes sem perda funcional ou rolagem horizontal indevida. | Must | Confirmado | Testes de viewport |
| RNF-007 | **Desempenho:** páginas públicas visam LCP ≤2,5 s e CLS ≤0,1 no percentil 75 sob perfil móvel acordado. | Should | Proposto | Lighthouse/RUM; depende do host |
| RNF-008 | **Desempenho:** consultas de lista são paginadas, sem N+1, com índices comprovados por `EXPLAIN` em volume de teste. | Must | Proposto | Teste de banco |
| RNF-009 | **Disponibilidade:** degradar integrações externas com mensagem/retentativa; sem promessa de SLA próprio no plano gratuito. | Should | Confirmado | Teste de falha |
| RNF-010 | **Manutenibilidade:** TypeScript strict, lint sem warnings, testes e build obrigatórios na CI. | Must | Confirmado | CI |
| RNF-011 | **Modularidade:** features não importam internos de outras features; contratos compartilhados explícitos e ADR para exceções. | Must | Confirmado | Revisão |
| RNF-012 | **Escalabilidade:** paginação por cursor e limites por requisição; scale-up/migração documentados antes de atingir cotas. | Should | Proposto | Teste de carga |
| RNF-013 | **Portabilidade:** instalação reproduzível a partir do Git, migrações e variáveis documentadas, sem dependência dos criadores. | Must | Confirmado | Instalação limpa |
| RNF-014 | **Internacionalização:** nenhuma nova string de UI fixa; pt-BR completo e fallback definido; formatos via locale. | Must | Confirmado | Testes i18n |
| RNF-015 | **Compatibilidade:** duas versões estáveis mais recentes de navegadores evergreen; matriz precisa ser revalidada por release. | Should | Proposto | E2E |
| RNF-016 | **Observabilidade:** logs estruturados sem segredos/PII, correlation ID e métricas mínimas de erro/latência em funções. | Should | Proposto | Integração |
| RNF-017 | **Backup:** política por instalação com RPO/RTO aprovados e restauração ensaiada; sem presumir recurso gratuito. | Must | Pendente de aprovação | PD-014 e exercício |
| RNF-018 | **Recuperação:** runbook versionado; migrações reversíveis ou plano de correção, restauração verificada em ambiente isolado. | Must | Proposto | Simulação |
| RNF-019 | **Documentação:** requisito, regra, aceite, teste e decisão mantêm identificadores/links sem órfãos. | Must | Confirmado | Verificador documental |
| RNF-020 | **Sustentabilidade:** vídeos e materiais grandes externos, imagens otimizadas, cotas monitoradas e caminho de migração sem monetização. | Must | Proposto | Revisão mensal |
| RNF-021 | **Integridade:** timestamps em UTC (`timestamptz`), UUIDs, FKs e constraints protegem invariantes. | Must | Proposto | Testes DB |
| RNF-022 | **Usabilidade:** tarefas básicas usam linguagem simples, feedback acionável, estados loading/empty/error e confirmação para ações destrutivas. | Must | Proposto | Teste com usuários |
| RNF-023 | **Abuso:** rate limits e idempotência em login, denúncias, tentativas, emissão e funções privilegiadas. | Must | Proposto | Testes negativos |
| RNF-024 | **Código aberto:** instalação em rede oferece acesso ao código correspondente conforme AGPL-3.0. | Must | Confirmado | Revisão de release |
