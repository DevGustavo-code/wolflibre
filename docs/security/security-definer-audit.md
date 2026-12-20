# Auditoria de funções `SECURITY DEFINER`

Auditoria estática atualizada em 12/12/2026. A implementação contém **21** funções `SECURITY DEFINER`; `private.set_updated_at` é a única `SECURITY INVOKER`. Proprietário efetivo será o papel que aplicar as migrações (normalmente o papel de migração do Supabase) e deve ser confirmado no banco com `pg_proc/proowner`. Todas as 21 fixam `search_path=''` e qualificam tabelas/schemas. Nenhuma usa SQL dinâmico.

| Função | Finalidade / por que elevação | Execução e identidade | Parâmetros/RLS | Cobertura e conclusão |
|---|---|---|---|---|
| `private.handle_new_user()` | Trigger Auth cria perfil/settings apesar de RLS; elevação necessária. | Só trigger; revogada de `public/anon/authenticated`; não usa `auth.uid()`, pois recebe `NEW` confiável do trigger. | Ignora metadata e não concede privilégios. | CT-001 pendente de DB; manter. |
| `private.handle_new_user_private_profile()` | Trigger Auth cria contato privado apesar de FORCE RLS; elevação necessária. | Só trigger; revogada de `public/anon/authenticated`; recebe `NEW` do trigger. | Usa apenas `full_name`/`phone` para dados privados, sujeitos a constraints; nunca lê metadata para privilégios. | pgTAP de schema/isolamento preparado; manter. |
| `private.validate_lesson_progress_relationship()` | Trigger consulta enrollment/aula sob FORCE RLS; necessária para integridade. | Só trigger; execução revogada. | Usa apenas `NEW`, rejeita revisão cruzada. | pgTAP cenário 7 preparado; manter. |
| `private.validate_assessment_lesson_relationship()` | Trigger valida aula/revisão. | Só trigger; execução revogada; sem identidade por ser constraint trigger. | `NEW.lesson_id/course_revision_id`, retorna erro fechado. | Teste dinâmico específico pendente; manter. |
| `private.validate_assessment_attempt_relationship()` | Trigger valida avaliação/inscrição. | Só trigger; execução revogada. | `NEW` e joins qualificados; APIs de tentativa bloqueadas. | Teste dinâmico específico pendente; manter. |
| `private.validate_certification_request_relationship()` | Trigger valida ownership da solicitação apesar de RLS. | Só trigger; execução revogada. | Compara requester/owner; API de certificação bloqueada. | CT-031/032 pendentes; manter. |
| `private.validate_certificate_relationship()` | Trigger protege relações históricas de certificado. | Só trigger; execução revogada. | Valida enrollment/decisão/revisão; emissão sem grant. | Cenário 13 bloqueia insert direto; manter. |
| `private.is_course_owner(uuid)` | Helper RLS evita recursão. | EXECUTE só `authenticated`; valida `auth.uid()` na comparação. | Retorna boolean, não dados; UUID arbitrário não concede acesso. | Indireta por CT-013/015; manter. |
| `private.can_read_course(uuid)` | Helper de leitura pública/própria sob RLS. | EXECUTE `anon/authenticated`; owner usa `auth.uid()`. | Público somente Published+visible. | CT-009/011 preparado; manter. |
| `private.can_edit_draft_course(uuid)` | Helper de edição própria. | Só `authenticated`; exige `auth.uid()`. | Draft, owner e sem revisão ativa. | CT-015/018 preparados; manter. |
| `private.can_read_revision(uuid)` | Helper de revisão visível/própria. | `anon/authenticated`; usa `auth.uid()` para owner. | Público somente revisão corrente publicada/visível. | CT-011 preparado; manter. |
| `private.can_edit_revision(uuid)` | Helper de revisão draft própria. | Só `authenticated`; exige owner por `auth.uid()`. | Bloqueia ativa/publicada. | Teste ownership indireto; manter. |
| `private.can_read_module(uuid)` | Encadeia leitura da revisão sem recursão. | `anon/authenticated`; herda validação anterior. | Boolean e UUID sem efeito lateral. | CT-011 indireto; manter. |
| `private.can_edit_module(uuid)` | Encadeia edição da revisão própria. | Só `authenticated`; herda owner. | Boolean, sem escrita. | CT-015 indireto; manter. |
| `private.can_read_lesson(uuid)` | Leitura de aula por revisão. | `anon/authenticated`; herda owner/publicação. | Boolean, joins qualificados. | CT-011 indireto; manter. |
| `private.can_edit_lesson(uuid)` | Edição de aula própria/draft. | Só `authenticated`; herda owner. | Boolean, sem escrita. | CT-015 indireto; manter. |
| `private.is_enrollment_owner(uuid)` | Helper de progresso sob RLS. | Só `authenticated`; compara `user_id=auth.uid()`. | UUID de terceiro retorna false. | CT-022/047 preparados; manter. |
| `private.can_read_assessment(uuid)` | Leitura de autor/inscrito sem gabarito. | Só `authenticated`; valida owner ou enrollment de `auth.uid()`. | Apenas boolean; grants por coluna ocultam `is_correct`. | CT-027/029 parcialmente preparados; manter. |
| `private.can_edit_assessment(uuid)` | Helper draft próprio. | Só `authenticated`; chama helper de revisão/owner. | Boolean; escrita ainda sem grant. | PD-009 bloqueia fluxo; manter. |
| `private.has_permission(text)` | Consulta grants protegidos sem política recursiva. | Só `authenticated`; exige `auth.uid()` não nulo. | Nome arbitrário só encontra grant ativo/vigente; não concede. | CT-043/045 preparados; manter. |
| `public.record_consent(text,text,text)` | RPC append-only associa `auth.uid()` e impede user_id forjado. | Valida `auth.uid()`, mas EXECUTE foi revogado de `anon/authenticated` na migração 008. | Inputs ainda passam constraints; não pode ser chamado pelo frontend. | Manter bloqueada até documentos oficiais e procedimento confiável de versionamento estarem configurados. |

## Verificações dinâmicas obrigatórias

Database CI deve confirmar proprietário, `prosecdef`, `proconfig`, ACL e impossibilidade de chamada direta das trigger functions; executar testes como `anon` e duas identidades `authenticated`. A análise estática não prova comportamento com FORCE RLS nem substitui pgTAP.
