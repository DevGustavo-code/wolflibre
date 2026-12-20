# Backlog priorizado de desenvolvimento

Estimativas preliminares em pontos relativos (1, 2, 3, 5, 8, 13), sujeitas a refinamento. Cada tarefa inclui título/descrição, prioridade, dependências, requisitos, aceite, esforço e labels; nenhuma issue foi criada remotamente.

## Sprint 2 — Banco, migrações e RLS

**Estado da entrega:** S2-01/S2-03/S2-04 foram implementadas parcialmente para o escopo independente das PDs; S2-02 possui estruturas bloqueadas e deixa denúncias pendentes. Execução SQL/pgTAP aguarda Docker ou o workflow de CI.

| Tarefa | Prioridade | Dependências / requisitos | Critério de aceite | Esforço | Labels |
|---|---|---|---|---:|---|
| S2-01 Esquema base: implementar migrações de identidade, conteúdo e aprendizagem do modelo aprovado. | Must | PD-005/008/016; RF-004–017 | constraints/FKs/índices e reset local reproduzível | 13 | `database`,`migration` |
| S2-02 Avaliação/certificação/governança: criar tabelas somente após decisões bloqueadoras. | Must | PD-009–013/020; RF-018–030 | histórico/snapshots sem cascata destrutiva | 13 | `database`,`security` |
| S2-03 RLS e funções auxiliares: negar por padrão e implementar policies. | Must | S2-01/02; RNF-001 | matriz A/B/P/C/M passa incluindo negativos | 13 | `rls`,`security` |
| S2-04 Seed sintético e testes DB: fixtures sem dados reais, pgTAP/SQL e EXPLAIN. | Must | S2-01–03 | reset+test automatizados; índices comprovados | 8 | `test`,`database` |

## Sprint 3 — Autenticação e perfis

| Tarefa | Prioridade | Dependências / requisitos | Critério de aceite | Esforço | Labels |
|---|---|---|---|---:|---|
| S3-01 OAuth/sessão/guards: integrar Google conforme PD-001. | Must | S2, PD-001/002; RF-001–003 | CA-001–003 e redirects seguros | 8 | `auth`,`frontend` |
| S3-02 Termos/consentimentos: UI versionada e persistência. | Must | PD-002; RF-005 | CA-005 e auditoria mínima | 5 | `privacy`,`auth` |
| S3-03 Perfis/configurações: público/privado, idioma/tema. | Must | PD-003/004; RF-004,027,028 | CA-004/027/028, a11y | 8 | `profile`,`i18n` |
| S3-04 Exclusão de conta: solicitação/retenção segura. | Must | PD-012; RF-006 | CA-006 sem cascata | 5 | `privacy`,`backend` |

## Sprint 4 — Catálogo de cursos

| Tarefa | Prioridade | Dependências / requisitos | Critério de aceite | Esforço | Labels |
|---|---|---|---|---:|---|
| S4-01 Catálogo paginado: busca, filtros, ordenação e estados. | Must | S2, PD-005/016; RF-007 | CA-007, desempenho/teclado | 8 | `catalog`,`frontend` |
| S4-02 Detalhe público: programa/criador/certificação sem vazamento. | Must | S4-01; RF-008 | CA-008 e 404 neutro | 5 | `catalog`,`a11y` |
| S4-03 Inscrição gratuita: idempotente e protegida. | Must | S3/S4-02, PD-006; RF-009 | CA-009 e RLS A/B | 5 | `learning`,`database` |

## Sprint 5 — Estúdio do Criador

| Tarefa | Prioridade | Dependências / requisitos | Critério de aceite | Esforço | Labels |
|---|---|---|---|---:|---|
| S5-01 Editor de curso: draft, metadados, capa e autosave/conflito. | Must | S2/S3, PD-004/016; RF-010 | CA-010/018 mass assignment | 13 | `creator`,`frontend` |
| S5-02 Estrutura e provider YouTube: módulos/aulas/reordenação/parser seguro. | Must | S5-01; RF-011–013 | CA-011–013, sem HTML arbitrário | 13 | `creator`,`security` |
| S5-03 Preview/publicação/ciclo: checklist, publish/unpublish/archive. | Must | S5-01/02, PD-007/008; RF-014/015/029 | CA-014/015/029 e histórico | 13 | `creator`,`workflow` |

## Sprint 6 — Aprendizagem e progresso

| Tarefa | Prioridade | Dependências / requisitos | Critério de aceite | Esforço | Labels |
|---|---|---|---|---:|---|
| S6-01 Player/aula: navegação, materiais, falhas externas e mobile. | Must | S4/S5; RF-012/013/016 | CT-021/051/052 | 8 | `learning`,`a11y` |
| S6-02 Progresso: confirmação manual, última aula e cálculo server-side. | Must | S6-01; RF-016 | CA-016, RLS A/B | 8 | `learning`,`backend` |
| S6-03 Conclusão/histórico: critérios versionados e idempotência. | Must | S6-02; RF-017/027 | CA-017/027 | 8 | `learning`,`database` |

## Sprint 7 — Avaliações

| Tarefa | Prioridade | Dependências / requisitos | Critério de aceite | Esforço | Labels |
|---|---|---|---|---:|---|
| S7-01 Editor de avaliação/revisões. | Should | S5, PD-009; RF-018 | CA-018, constraints e a11y | 8 | `assessment`,`creator` |
| S7-02 Tentativa segura: projeção sem gabarito e limites atômicos. | Should | S7-01; RF-019 | CA-019, CT-027–029 | 8 | `assessment`,`security` |
| S7-03 Correção/resultado: função confiável, feedback e conclusão. | Should | S7-02; RF-020 | CA-020, fraude negada | 8 | `assessment`,`edge-function` |

## Sprint 8 — Certificação

| Tarefa | Prioridade | Dependências / requisitos | Critério de aceite | Esforço | Labels |
|---|---|---|---|---:|---|
| S8-01 Solicitação e workspace de análise. | Could | PD-010–013; RF-021/022 | CA-021/022 e separação C/M | 13 | `certification`,`governance` |
| S8-02 Emissão snapshot/PDF: instalar `pdf-lib` somente aqui. | Could | S8-01/S6/S7; RF-023 | emissão única, snapshot imutável | 13 | `certificate`,`edge-function` |
| S8-03 Validação/revogação/continuidade. | Could | S8-02, PD-015; RF-023 | CA-023, dados mínimos | 8 | `certificate`,`privacy` |

## Sprint 9 — Moderação e segurança

| Tarefa | Prioridade | Dependências / requisitos | Critério de aceite | Esforço | Labels |
|---|---|---|---|---:|---|
| S9-01 Denúncias/anti-spam: alvos, categorias e fila restrita. | Must | PD-020; RF-024 | CA-024, rate limit sem punição automática | 8 | `moderation`,`security` |
| S9-02 Ações/contestação: workflow, notificações e auditoria. | Must | S9-01; RF-025/030 | CA-025/030 e histórico append-only | 13 | `moderation`,`audit` |
| S9-03 Permissões/bootstrap: grants granulares e runbook. | Must | PD-011; RF-026 | CA-026, CT-043–046 | 8 | `authorization`,`governance` |
| S9-04 Hardening: threat model, CSP, rate limits e privacy review. | Must | todas | cenários de segurança e scanner aprovados | 8 | `security`,`privacy` |

## Sprint 10 — Integração, implantação e lançamento

| Tarefa | Prioridade | Dependências / requisitos | Critério de aceite | Esforço | Labels |
|---|---|---|---|---:|---|
| S10-01 E2E/a11y/regressão: jornadas críticas e navegadores aprovados. | Must | S3–S9, PD-019 | CTs críticos e revisão manual | 13 | `e2e`,`a11y` |
| S10-02 Carga/observabilidade/abuso: metas, logs e alertas. | Must | PD-016/018; RNF-007/008/016/023 | relatório e runbook sem PII | 8 | `performance`,`observability` |
| S10-03 Backup/restore/sunset: ensaio isolado e exportação. | Must | PD-014/015; RNF-017/018 | restauração comprovada e runbooks | 8 | `backup`,`operations` |
| S10-04 Deploy/release: Cloudflare/Supabase por ambiente e checklist AGPL. | Must | todas as decisões de lançamento | CI, smoke, docs e rollback aprovados | 8 | `deployment`,`release` |

## Ordem crítica

PDs bloqueadoras → S2 esquema/RLS → S3 identidade → S4 catálogo/inscrição → S5 autoria/publicação → S6 progresso → S7 avaliações → S8 certificação → S9 governança → S10 release. Certificação pode ser adiada sem impedir cursos comunitários.
