# Estado de implementação das Sprints 2–3

**Bloqueio da Sprint 4:** as execuções públicas Database CI 1 e 2 aplicaram migrações, seed e lint, mas falharam no passo pgTAP; os logs detalhados não estavam acessíveis sem autenticação. A geração de `database.types.ts` foi pulada. O catálogo permanece desabilitado e seus tipos de domínio não são apresentados como tipos gerados do schema.

Persistência pronta não equivale a requisito funcional concluído. Nenhum RF foi marcado como integralmente implementado.

| Domínio | Tabelas | Requisitos | Estado real | Bloqueio |
|---|---|---|---|---|
| Identidade | `profiles`, `user_private_profiles`, `user_settings`, `consent_records` | RF-001–RF-005 | Google e e-mail/senha, sessão, contato privado, perfil opt-in/preferências implementados e testados isoladamente; persistência/RLS não executada; consent RPC bloqueado até textos oficiais | OAuth/SMTP externos e DB real |
| Conteúdo | `categories`, `courses`, `course_revisions`, `course_modules`, `lessons`, `lesson_resources` | RF-007–RF-015 | Rascunhos próprios, leitura Published+visible e integridade estrutural | publicação e taxonomia: PD-005/PD-008/PD-016 |
| Aprendizagem | `enrollments`, `lesson_progress` | RF-009, RF-016, RF-017 | Inscrição/progresso próprios e validação aula–revisão | não há publicação; conclusão: PD-007/PD-008 |
| Avaliação | cinco tabelas | RF-018–RF-020 | Estrutura/constraints e leitura sem `is_correct`; escrita/tentativas/correção negadas | PD-009 |
| Certificação | três tabelas | RF-021–RF-023 | Estrutura e integridade; nenhum grant/API de cliente | PD-010–PD-015 |
| Permissões/auditoria | `permissions`, `user_permissions`, `audit_logs` | RF-026, RF-030 | Catálogo e consulta própria; sem grants ou escrita de auditoria | bootstrap: PD-011 |
| Moderação | nenhuma | RF-024, RF-025 | Não implementado | PD-020 |

## Métricas estáticas

Nove migrações e 23 tabelas. A nona migração adiciona 2 constraints nomeadas, 1 função `SECURITY DEFINER`, 2 triggers e 2 políticas RLS às métricas anteriores, além dos grants/revokes por coluna. Os totais exatos são produzidos pelo validador estático; não constituem evidência de aplicação PostgreSQL.

Validação estática passou com 61 asserções pgTAP preparadas. Docker/Podman continuam ausentes; as execuções públicas do GitHub Actions confirmaram aplicação/lint das migrações, mas falharam no pgTAP. Os logs detalhados exigiram autenticação e não puderam ser obtidos pela API pública. Geração/integração de `database.types.ts` permanece pendente porque o passo foi pulado após a falha.

## Evidência de identidade

- Implementado/teste isolado: cliente opcional, PKCE, callback inválido, retorno seguro, estados de sessão, logout/cache, guards, schemas, formulários e tema.
- E2E sem serviço externo: home, login indisponível, rota protegida fechada, termos e privacidade.
- Pendente de integração: OAuth Google real, trigger Auth, leitura/update de perfil sob RLS e múltiplos usuários.
- Confirmado/implementado isoladamente: cadastro por e-mail, recuperação, perfil privado/opt-in e avatar por iniciais (PD-001–PD-004).
- Bloqueado por configuração externa: cadastro público e consentimento até operador, contato e textos versionados oficiais; Google/SMTP reais.

## Critérios de aceite da Sprint 3

| Critério | Classificação |
|---|---|
| Página inicial/login e execução sem credenciais | Implementado; teste unitário/E2E local |
| Início OAuth Google | Implementado com SDK e mock de fronteira; configuração externa pendente |
| Callback PKCE e retorno seguro | Implementado; callback inválido testado; OAuth real pendente |
| Identificação/restauração/expiração de sessão | Implementado; teste isolado |
| Perfil próprio e update de campos permitidos | Implementado; componente testado; banco/RLS não executado |
| Preferências de idioma/tema | Implementado; schema/tema testados; persistência real pendente |
| Logout e limpeza de cache | Implementado; teste isolado |
| Proteção contra perfil alheio | RLS/pgTAP preparados; não comprovado dinamicamente |
| White Label | Preservado em identidade, branding e documentos configuráveis |
| Termos/consentimento | Interface provisória; gravação deliberadamente bloqueada por PD-002 |
