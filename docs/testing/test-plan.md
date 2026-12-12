# Plano de testes

## Autenticação aprovada

Testes unitários cobrem schemas de nome/e-mail/telefone/senha/confirmação, serviços oficiais do SDK, respostas neutras, OAuth preservado e iniciais. Componentes cobrem indisponibilidade e perfil próprio. O E2E sem serviços externos cobre rotas públicas e falha fechada. Homologação exige Supabase descartável com confirmação local/capturador de e-mail, dois usuários sintéticos e execução da migração 009/RLS; mocks não homologam autenticação, SMTP nem vinculação de identidades.

## Níveis e responsabilidades

- **Unitário:** parsers YouTube, schemas, cálculos, estados e funções puras.
- **Componente:** formulários/estados/teclado/i18n com React Testing Library.
- **Integração:** Auth, queries, funções e contratos com ambiente isolado.
- **Banco/RLS:** pgTAP ou SQL transacional com anon, usuários A/B, P, C, M e processo; obrigatório antes de migração remota.
- **E2E:** jornadas críticas em viewport móvel/desktop, sem produção.
- **Acessibilidade:** axe automatizado e revisão manual de teclado, foco, leitor de tela e contraste.
- **Regressão:** CI em PR; smoke pós-deploy autorizado; restauração periódica.

## Gates por sprint

Migração só avança com constraints, RLS e cenários negativos. Feature só avança com unitários/componentes, integração de autorização e E2E crítico. Release exige lint/typecheck/test/build, zero segredo, dependências analisadas, migração/restauração ensaiadas, links e documentos revisados.

## Dados e ambientes

Factories geram dados sintéticos determinísticos; nunca copiar produção. IDs A/B testam isolamento. Relógio e provider externo são controlados. Testes de funções usam projeto local/efêmero. Falhas não são ocultadas; testes não podem apenas afirmar `true`.

## Matriz resumida

| Risco | Requisitos | Cobertura mínima |
|---|---|---|
| Rascunho/edição alheia | RF-007, RF-010–RF-015 | RLS negativo + integração + E2E |
| Progresso/conclusão | RF-016–RF-017 | unitário de cálculo + RLS + concorrência |
| Gabarito/fraude | RF-018–RF-020 | projeção, RLS, função, payload adulterado |
| Certificação | RF-021–RF-023 | separação de permissão, snapshot/idempotência/revogação |
| Moderação | RF-024–RF-026 | escopo, ausência de punição automática, auditoria |
| Privacidade | RF-004–RF-006, RF-027–RF-030 | projeções, retenção, export/delete, log redaction |

Metas de cobertura numérica são PD-019; o gate é cobertura de comportamento/risco, não porcentagem isolada.

## Implementação da Sprint 2

Foram preparadas 60 asserções pgTAP em dois arquivos: schema/constraints/grants e autorização com roles/claims distintas. Elas cobrem rascunhos, perfil privado por padrão, contato privado, ownership, mass assignment, progresso cruzado, revisão incompatível, autoelevação, separação C/M, emissão direta, consentimento bloqueado e auditoria. O workflow `Database CI` executará start, reset, lint e pgTAP sem segredos ou banco remoto.

**Estado:** verificação estática aprovada; pgTAP e migrações não executados localmente por ausência de Docker. Nenhuma segurança RLS é declarada comprovada até o workflow ou uma stack local passar.

## Revalidação local do frontend

Em 12/12/2026, com Node.js 24.24.0 e NPM 11.21.3, passaram `npm ci`, lint, typecheck, 4 testes Vitest, build e verificação Prettier. O smoke Robot Framework foi executado de ponta a ponta contra o preview local com Chromium 158.0.8127.107 e ChromeDriver da mesma versão em modo headless: 1 teste aprovado. Essa validação resolve a limitação local anterior de navegador/driver, mas não altera o estado pendente dos testes PostgreSQL/RLS.

Na Sprint 3, a suíte foi ampliada para configuração Supabase, OAuth/redirect, sessão, guards, perfil, preferências e callback. O CI ganhou validação documental e smoke headless sem credenciais; Database CI gera tipos somente após reset/lint/pgTAP. Login Google real e consultas RLS não pertencem aos testes isolados.

Resultado local após PD-001–PD-004 em 12/12/2026: 14 arquivos/39 testes Vitest aprovados e 5/5 cenários Robot Framework aprovados com Chromium/ChromeDriver 158 headless (incluindo rotas convencionais em falha fechada). O build passou com aviso de chunk principal de 774,46 kB minificado; code splitting deve ser avaliado sem mascarar o limite.
