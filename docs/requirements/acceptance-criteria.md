# Critérios de aceite

| ID | Requisito | Cenário Given/When/Then |
|---|---|---|
| CA-001 | RF-001 | **Dado** visitante e instalação configurada, **quando** conclui Google OAuth/PKCE ou cadastro por e-mail com confirmação, **então** ambos usam a mesma identidade, sessão e perfil; callback adulterado falha e nenhum metadado concede privilégio. |
| CA-002 | RF-002 | Dada sessão válida, quando recarrega, então ela é restaurada; dada sessão expirada sem renovação, rota privada redireciona ao login e limpa estado. |
| CA-003 | RF-003 | Dado e-mail informado, recuperação/reenvio retornam resposta neutra; somente sessão/token de recuperação válido redefine a senha do próprio usuário; link inválido/expirado falha. |
| CA-004 | RF-004 | Dado perfil próprio, quando salva campos válidos, então somente campos permitidos mudam; perfil nasce privado, publicação é opt-in e nunca expõe nome completo, e-mail ou telefone; avatar contém iniciais. |
| CA-005 | RF-005 | Dada versão oficial vigente, quando há aceite explícito, então finalidade/versão/data são registradas uma vez; documentos ausentes bloqueiam cadastro e nenhum aceite é automático. |
| CA-006 | RF-006 | Dada sessão reautenticada, quando confirma exclusão, então solicitação auditada é criada e vínculos impedem cascata destrutiva. |
| CA-007 | RF-007 | Dados cursos em estados variados, quando visitante busca/filtra/pagina, então somente publicados não ocultos aparecem, sem duplicação entre cursores. |
| CA-008 | RF-008 | Dado curso publicado, quando abre slug, então vê todas as informações públicas; rascunho alheio retorna não encontrado. |
| CA-009 | RF-009 | Dado curso publicado e usuário sem inscrição, quando confirma, então uma inscrição gratuita é criada; repetição não duplica. |
| CA-010 | RF-010 | Dado usuário autenticado, quando cria curso, então nasce Draft e próprio; tentativa de editar curso alheio é negada por RLS. |
| CA-011 | RF-011 | Dado curso próprio, quando reordena módulos/aulas, então posições ficam únicas/contíguas na transação; curso alheio não muda. |
| CA-012 | RF-012 | Dada URL YouTube permitida, quando salva, então apenas ID/URL canônica são persistidos e embed interno é gerado; HTML/host não permitido é rejeitado. |
| CA-013 | RF-013 | Dado material HTTPS válido, quando salva, então abre com proteção; `javascript:`, conteúdo ativo e URL inválida são rejeitados. |
| CA-014 | RF-014 | Dado curso próprio completo, quando publica, então muda para Published e entra no catálogo; incompleto não publica; unpublish preserva histórico. |
| CA-015 | RF-015 | Dado curso publicado com alunos, quando nova revisão é ativada, então mudança é rastreada e snapshots/progresso anteriores não são sobrescritos. |
| CA-016 | RF-016 | Dada inscrição ativa, quando aluno marca aula própria, então progresso server-side e última aula atualizam; vídeo reproduzido sozinho não conclui. |
| CA-017 | RF-017 | Dados todos os critérios cumpridos, quando servidor verifica, então registra uma conclusão idempotente; com pendência, informa-a sem concluir. |
| CA-018 | RF-018 | Dado curso próprio, quando configura avaliação coerente, então ativa revisão; sem resposta correta/nota válida, ativação falha. |
| CA-019 | RF-019 | Dada tentativa disponível, quando inicia, então payload não contém gabarito; tentativa excedente, alheia ou reenviada indevidamente é negada. |
| CA-020 | RF-020 | Dada tentativa enviada, quando função corrige, então nota/aprovação são persistidas uma vez; cliente não consegue forjar resultado. |
| CA-021 | RF-021 | Dado curso publicado elegível, quando proprietário solicita, então snapshot/revisão e estado Pending são registrados; não proprietário falha. |
| CA-022 | RF-022 | Dada permissão específica, quando responsável decide com justificativa, então histórico é append-only; usuário comum ou moderador sem permissão falha. |
| CA-023 | RF-023 | Dada conclusão elegível/autorizada, quando emite, então snapshot, ID/código e PDF são únicos; validação mostra dados mínimos e revogação não apaga registro. |
| CA-024 | RF-024 | Dado usuário e alvo visível, quando denuncia com categoria, então registro restrito é criado; spam é limitado sem punição automática do alvo. |
| CA-025 | RF-025 | Dada denúncia e permissão de moderação, quando decide, então ação/motivo/auditoria são registrados; sem permissão não lê fila nem atua. |
| CA-026 | RF-026 | Dado processo concessor autorizado, quando concede permissão escopada, então vigência é auditada; autoelevação e permissão universal são impossíveis. |
| CA-027 | RF-027 | Dado usuário, quando abre áreas pessoais, então vê apenas seus registros paginados e estados vazios acessíveis; IDs de terceiros não alteram resultado. |
| CA-028 | RF-028 | Dado perfil público, quando visitante abre username, então vê somente campos públicos e cursos publicados; e-mail/progresso nunca aparecem. |
| CA-029 | RF-029 | Dado conteúdo próprio sem dependências, quando exclui com confirmação, então é removido controladamente; com histórico, é arquivado e FKs permanecem. |
| CA-030 | RF-030 | Dada operação crítica, quando conclui, então log contém ator/ação/alvo/data/resultado mínimos e cliente não pode alterar/excluir o log. |

Todos os critérios exigem também estados acessíveis de carregamento, vazio, erro e negação quando houver interface.
