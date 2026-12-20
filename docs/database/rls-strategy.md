# Estratégia de Row Level Security

## Identidade privada adicionada

`user_private_profiles` usa `ENABLE/FORCE RLS`, FK 1:1 com `auth.users`, SELECT/UPDATE apenas quando `user_id = auth.uid()` e grants de update somente para `full_name`/`phone`. `anon` não recebe grant. `profiles.avatar_url` foi revogado de clientes no MVP; consultas públicas projetam somente campos permitidos de linhas `is_public=true`, derivando iniciais na interface. A migração e os testes negativos estão preparados, mas não homologados sem PostgreSQL com identidades distintas.

## Estado implementado

As 23 tabelas físicas possuem `ENABLE/FORCE RLS`. A migração 009 acrescenta duas políticas às 34 anteriores e grants por coluna. `anon` lê somente categorias ativas, perfis públicos e conteúdo Published+visible; `authenticated` soma dados próprios/rascunhos próprios. Avaliações expõem somente colunas sem gabarito. Tentativas, respostas, certificação, certificados e auditoria não têm grants/policies de escrita para clientes. Permissões podem ser consultadas pelo próprio usuário, mas nunca autoatribuídas.

Helpers ficam em `private`, usam `SECURITY DEFINER` apenas para evitar recursão de RLS, `search_path=''`, referências qualificadas, revokes e execução mínima. A segurança foi verificada estaticamente e tem pgTAP preparado; sem execução real, não é considerada comprovada.

## Princípios

RLS é habilitada e forçada em toda tabela exposta. Políticas são pequenas, por operação, baseadas em `auth.uid()`, propriedade, inscrição, estado e funções de permissão estáveis. Chave publicável é esperada; `service_role` nunca vai ao frontend nem vira atalho genérico. Views usam `security_invoker` quando disponível. Funções privilegiadas fixam `search_path`, validam JWT/escopo e têm grants mínimos.

## Estratégia por entidade

| Entidades | SELECT | INSERT/UPDATE/DELETE |
|---|---|---|
| `profiles` | público: projeção/view de campos públicos; próprio: completo | próprio em colunas permitidas; delete via fluxo |
| `user_settings`, `consent_records` | somente `user_id=auth.uid()` | próprio para settings; consent via função append-only |
| `categories` | público lê ativas | somente processo governado |
| `courses`, `course_revisions`, `course_modules`, `lessons`, `lesson_resources` | público lê árvore Published+visible; owner lê todas próprias; C/M somente escopo de caso | owner e apenas recurso próprio/editável; publish via função; M não edita autoria |
| `enrollments` | somente `user_id=auth.uid()` | próprio insere para Published; atualizações calculadas por função; sem delete comum |
| `lesson_progress` | por enrollment próprio | próprio/função, validando lesson pertence à revisão inscrita |
| `assessments`, `assessment_questions` | aluno inscrito lê projeção ativa; owner lê próprias | owner apenas draft/revisão; ativação via função |
| `assessment_options` | aluno lê view sem `is_correct`; owner draft | respostas corretas nunca por política pública; função confiável corrige |
| `assessment_attempts`, `assessment_answers` | enrollment próprio | função inicia/envia/corrige; answers só na tentativa aberta própria |
| `certification_requests`, `certification_decisions` | proprietário vê própria; C com permissão ativa vê fila mínima | owner solicita; C decide/revoga via função; append-only |
| `certificates` | próprio lê; público consulta função por hash/código e recebe projeção mínima | emissão/revogação somente função autorizada |
| `reports`, `moderation_actions` | denunciante vê status mínimo; M ativo vê escopo | usuário cria denúncia; M age via função; sem delete/update histórico |
| `permissions`, `user_permissions` | usuário vê grants próprios mínimos; processo lê | gestão apenas função bootstrap/governada |
| `audit_logs` | investigação com permissão escopada | somente trigger/função; nunca cliente |

## Funções auxiliares propostas

`owns_course(course_id)`, `is_enrolled(course_id)`, `has_permission(key, scope)`, `can_read_revision(revision_id)` e `certificate_public_view(code)` devem ser `stable`, simples, testadas contra recursão e não aceitar `user_id` fornecido pelo cliente como identidade.

## Cenários negativos obrigatórios

1. usuário troca UUID na URL e não lê/edita draft, perfil, progresso, tentativa ou certificado alheio (IDOR);
2. criador não publica/edita curso de outro, mesmo conhecendo IDs;
3. aluno não seleciona `is_correct`, não altera score/passed e não cria conclusão direta;
4. moderador não aprova certificação e certificador não acessa fila de moderação;
5. permissão expirada/revogada falha imediatamente; metadata JWT não cria poder sem registro válido;
6. mass assignment de `owner_id`, `status`, `moderation_status`, `score`, `passed`, `issuer` ou `revoked_at` falha;
7. usuário não emite/revoga certificado nem insere auditoria;
8. anônimo lê apenas curso publicado/visível e validação mínima por código não enumerável;
9. curso Unpublished/Archived respeita política aprovada sem vazar catálogo;
10. função com payload adulterado, idempotency key reutilizada por outro ator ou target fora do escopo falha fechada.

## Riscos específicos

- **Broken access control/IDOR:** ownership e joins no banco, não filtros do cliente.
- **Escalonamento:** permissões separadas, concessão fora do usuário comum e auditoria.
- **Fraude:** progresso calculado, correção e emissão transacionais no servidor.
- **Exposição:** views/projeções específicas; gabarito e snapshots restritos.
- **Mass assignment:** RPCs com parâmetros explícitos e grants de coluna/tabela mínimos.

Na Sprint 2, cada política deverá ter teste SQL com usuários anônimo, A, B, proprietário, C, M e processo autorizado, incluindo `EXPLAIN` das consultas críticas.
