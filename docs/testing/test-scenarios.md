# Cenários de teste

## Autenticação convencional e privacidade

- **Cadastro válido (subcaso de CT-001):** com instalação/SMTP/documentos oficiais, dados válidos e aceites explícitos criam conta não privilegiada e solicitam confirmação.
- **Validação cadastral (subcaso de CT-005):** nome, e-mail, telefone E.164, senha longa e confirmação inválidos são rejeitados.
- **Enumeração e recovery (expansão de CT-004):** cadastro duplicado, recuperação e reenvio retornam mensagem neutra; somente código/sessão recovery válido permite `updateUser`.
- **Contato/perfil (expansão de CT-005/CT-048):** anon e outro usuário não leem nome completo/telefone; o perfil nasce privado e, após opt-in, expõe apenas nome de exibição, biografia e iniciais.
- **Identidade (subcaso de CT-001):** Google e senha com mesmo e-mail verificado seguem vinculação oficial, sem fusão própria nem privilégio por metadata.

Os subcasos de integração exigem ambiente descartável e permanecem preparados, não homologados. Nenhum teste envia e-mail real a terceiros.

Os IDs abaixo são ligados à [rastreabilidade](../requirements/requirements-traceability.md). “Nível” indica a camada principal, sem excluir outras.

Na Sprint 2, CT-006, CT-007, CT-009, CT-011, CT-013, CT-018, CT-022, CT-027, CT-043, CT-045, CT-047, CT-048 e CT-050 possuem asserções de schema/RLS explicitamente rastreadas. Há também testes para revisão incompatível, emissão direta bloqueada e constraints. Estão **preparados, mas não executados** por ausência de Docker. Cenários que exigem publicação, tentativas/correção, certificação ou moderação permanecem pendentes.

Na Sprint 3, CT-002/CT-003 possuem testes isolados de retorno seguro, callback inválido, restauração falha, logout/cache e guard; CT-005 possui teste de componente/schema. CT-001 (OAuth/trigger real), CT-005 no banco e CT-006/CT-007 sob RLS continuam pendentes de ambiente executável/autorizado. Smoke E2E cobre configuração ausente e falha fechada, não login Google.

| ID | Cenário Given/When/Then | Tipo | Nível |
|---|---|---|---|
| CT-001 | Dado visitante, quando conclui OAuth válido, então cria/restaura perfil mínimo. | Positivo | Integração/E2E |
| CT-002 | Dado callback/return URL adulterado, quando retorna, então rejeita/open redirect não ocorre. | Segurança | Integração |
| CT-003 | Dada sessão expirada sem refresh, quando abre rota privada, então limpa e redireciona. | Negativo | Componente/E2E |
| CT-004 | Dada busca de recuperação, então resposta não enumera conta. | Privacidade | Integração |
| CT-005 | Dado usuário A, quando edita perfil A válido, então persiste campos permitidos. | Positivo | Componente/DB |
| CT-006 | Dado A e ID de B, quando lê/edita privado de B, então RLS nega. | Autorização | RLS |
| CT-007 | Dado perfil público, então e-mail, consentimento e progresso não aparecem. | Privacidade | RLS/E2E |
| CT-008 | Dada exclusão com vínculos, então não ocorre cascata e solicitação é auditada. | Negativo | DB/Integração |
| CT-009 | Dados estados variados, quando consulta catálogo, então só Published+visible. | Positivo/segurança | RLS/E2E |
| CT-010 | Dada paginação, então cursor não duplica/omite sob ordenação estável. | Limite | Integração |
| CT-011 | Dado draft conhecido por slug, visitante/B recebe 404 neutro. | Autorização | RLS/E2E |
| CT-012 | Dada inscrição repetida, então existe uma linha/progresso preservado. | Idempotência | DB |
| CT-013 | Dado A, ao criar curso nasce Draft owner=A. | Positivo | DB/Integração |
| CT-014 | Dado curso incompleto, publicar falha com checklist acessível. | Negativo | Componente/Integração |
| CT-015 | Dado curso de A, B não altera/publica/reordena mesmo com UUID. | Autorização | RLS |
| CT-016 | Dado `javascript:`/host externo, recurso/vídeo é rejeitado. | Segurança | Unitário/Integração |
| CT-017 | Dado HTML/iframe/script em campos, então não executa nem é armazenado como embed. | XSS | Componente/E2E |
| CT-018 | Dado payload com owner/status/moderação, campos protegidos não mudam. | Mass assignment | Integração |
| CT-019 | Dada reordenação concorrente, então constraint/transação preserva posições. | Concorrência | DB |
| CT-020 | Dado curso com inscritos, exclusão vira archive/unpublish conforme política. | Integridade | Integração |
| CT-021 | Dada inscrição própria, aluno abre última aula e navega. | Positivo | E2E |
| CT-022 | Dado A, ID de enrollment/progress de B é negado. | Autorização | RLS |
| CT-023 | Dado playback sem confirmação, progresso não conclui. | Regra | Unitário/E2E |
| CT-024 | Dadas aulas cumpridas, percentual/conclusão são calculados idempotentemente no servidor. | Positivo | DB/Integração |
| CT-025 | Dada avaliação incoerente, ativação falha. | Negativo | Unitário/Integração |
| CT-026 | Dada revisão com tentativas, mudança de gabarito cria nova revisão. | Integridade | DB |
| CT-027 | Dada tentativa, payload do aluno não contém `is_correct`. | Segurança | Integração |
| CT-028 | Dadas tentativas esgotadas, nova tentativa é negada atomicamente. | Negativo | DB |
| CT-029 | Dado A, tentativa/respostas de B não são legíveis. | Autorização | RLS |
| CT-030 | Dado cliente altera score/passed, banco ignora/nega e função recalcula. | Fraude | Integração/RLS |
| CT-031 | Dado proprietário, solicita certificação para revisão publicada e cria Pending único. | Positivo | Integração |
| CT-032 | Dado não proprietário, solicitação falha. | Autorização | RLS |
| CT-033 | Dado C válido, aprova/recusa com justificativa e histórico. | Positivo | Integração |
| CT-034 | Dado M sem C, decisão certificadora é negada. | Separação | RLS |
| CT-035 | Dado C, dados pessoais não necessários não são retornados. | Privacidade | Integração |
| CT-036 | Dada elegibilidade, emissão concorrente gera um certificado/código. | Idempotência | DB/Integração |
| CT-037 | Dada edição posterior, snapshot do certificado não muda. | Integridade | DB |
| CT-038 | Dado código inválido/revogado, validação não enumera nem expõe além do mínimo. | Segurança | Integração/E2E |
| CT-039 | Dada denúncia válida, cria registro confidencial e status inicial. | Positivo | Integração |
| CT-040 | Dado usuário comum, fila/evidência de denúncias é negada. | Autorização | RLS |
| CT-041 | Dado spam de denúncias, rate limit atua e alvo não é punido automaticamente. | Abuso | Integração |
| CT-042 | Dado M escopado, ação registra motivo/auditoria e não edita autoria. | Positivo | Integração |
| CT-043 | Dado C sem M, moderação é negada; M sem C não certifica. | Separação | RLS |
| CT-044 | Dada permissão expirada/revogada, ação falha imediatamente. | Autorização | RLS |
| CT-045 | Dado usuário, autoelevação ou grant além do escopo falha. | Escalonamento | Integração |
| CT-046 | Dada operação crítica sem auditoria persistível, transação falha fechada. | Integridade | DB |
| CT-047 | Dada área pessoal de A, apenas registros de A são paginados. | Privacidade | RLS/E2E |
| CT-048 | Dado perfil privado/suspenso, visitante recebe projeção mínima/404. | Privacidade | RLS |
| CT-049 | Dado registro com dependências, delete físico é impedido. | Integridade | DB |
| CT-050 | Dado audit log, cliente não insere/atualiza/remove. | Segurança | RLS |
| CT-051 | Dado viewport 320 px/teclado, fluxo crítico permanece operável, foco e mensagens acessíveis. | Acessibilidade | Componente/E2E/manual |
| CT-052 | Dada falha YouTube/Supabase transitória, UI exibe estado acionável sem perder dados ou vazar detalhes. | Resiliência | Componente/E2E |
