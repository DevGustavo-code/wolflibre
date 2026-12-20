# Requisitos funcionais

Prioridades seguem MoSCoW. Em todos os fluxos, falhas de validação preservam dados seguros, exibem mensagem acessível e não ampliam autorização.

## RF-001 — Autenticar com Google ou e-mail e senha

- **Descrição/objetivo:** criar conta ou sessão via Google OAuth/PKCE ou e-mail/senha, sempre pelo Supabase Auth e no mesmo modelo de identidade. **Atores:** visitante, Google, SMTP, Supabase Auth.
- **Pré-condições:** instalação, método e documentos oficiais configurados. **Fluxo principal:** escolher método; no Google validar callback; no convencional validar nome completo, e-mail, telefone configurável, senha e confirmação; confirmar e-mail; criar perfil privado; entrar e redirecionar somente a destino interno.
- **Alternativos:** credenciais inválidas, conta não confirmada, duplicidade, rate limit, cancelamento, callback inválido ou provedor indisponível encerram sem ampliar acesso e evitam enumeração. **Pós-condições:** sessão válida e perfil associado a `auth.users`; senha permanece exclusivamente no Supabase Auth.
- **Regras:** RN-001, RN-002, RN-004. **Aceite:** CA-001. **Prioridade:** Must Have. **Dependências:** Supabase Auth, SMTP, termos, RF-005. **Status:** Confirmado.

## RF-002 — Encerrar e restaurar sessão

- **Descrição/objetivo:** encerrar sessão explicitamente e restaurá-la com segurança entre acessos. **Atores:** usuário autenticado, Supabase Auth.
- **Pré-condições:** sessão existente. **Fluxo principal:** SDK restaura token; expiração tenta renovação; logout revoga estado local e retorna a área pública.
- **Alternativos:** renovação falha, sessão expira ou token é inválido: limpar estado e solicitar novo login. **Pós-condições:** rotas privadas nunca permanecem acessíveis sem sessão.
- **Regras:** RN-003. **Aceite:** CA-002. **Prioridade:** Must Have. **Dependências:** RF-001. **Status:** Confirmado.

## RF-003 — Recuperar acesso

- **Descrição/objetivo:** recuperar senha convencional, reenviar confirmação e orientar recuperação Google sem revelar contas. **Atores:** usuário, Supabase Auth, SMTP, Google.
- **Pré-condições:** e-mail convencional elegível ou conta Google. **Fluxo principal:** solicitar link temporário com resposta neutra; validar token/sessão de recovery; definir senha própria; encerrar a sessão de recuperação.
- **Alternativos:** abuso recebe limitação; token expirado exige nova solicitação. **Pós-condições:** acesso recuperado ou orientação segura apresentada.
- **Regras:** RN-004, RN-005. **Aceite:** CA-003. **Prioridade:** Must Have. **Dependências:** Supabase Auth e SMTP. **Status:** Confirmado.

## RF-004 — Gerenciar perfil e privacidade

- **Descrição/objetivo:** editar nome completo/telefone privados, nome de exibição, biografia, idioma, aparência e opção de perfil público; representar avatar por iniciais. **Atores:** usuário autenticado, visitante (leitura pública opt-in).
- **Pré-condições:** perfil existente. **Fluxo principal:** carregar campos permitidos; validar; salvar somente colunas autorizadas; refletir preferências.
- **Alternativos:** nome/telefone inválido ou texto excedente é rejeitado; falha parcial é informada. **Pós-condições:** perfil atualizado, privado por padrão; e-mail, telefone e nome completo nunca entram na projeção pública.
- **Regras:** RN-006 a RN-009. **Aceite:** CA-004. **Prioridade:** Must Have. **Dependências:** RF-001. **Status:** Confirmado.

## RF-005 — Aceitar termos e registrar consentimentos

- **Descrição/objetivo:** registrar versão, instante e finalidade dos aceites necessários. **Atores:** visitante/usuário.
- **Pré-condições:** documentos versionados disponíveis. **Fluxo principal:** apresentar termos acessíveis; obter ação afirmativa; persistir versão e data; permitir consulta.
- **Alternativos:** recusa impede apenas operações que exigem o aceite; nova versão solicita renovação quando aplicável. **Pós-condições:** evidência mínima registrada.
- **Regras:** RN-002, RN-010. **Aceite:** CA-005. **Prioridade:** Must Have. **Dependências:** textos jurídicos, operador e contato configurados pela instalação (configuração externa pendente). **Status:** Confirmado.

## RF-006 — Solicitar exclusão da conta

- **Descrição/objetivo:** permitir solicitação confirmada, com análise de vínculos e prazo informado. **Atores:** usuário, processo interno autorizado.
- **Pré-condições:** sessão recente. **Fluxo principal:** explicar efeitos; reautenticar; registrar solicitação; restringir conta; executar anonimização/exclusão conforme política.
- **Alternativos:** cursos, certificados ou auditoria exigem retenção/anonimização; cancelamento dentro do prazo restaura a solicitação. **Pós-condições:** dados tratados e evento auditado.
- **Regras:** RN-011, RN-012. **Aceite:** CA-006. **Prioridade:** Must Have. **Dependências:** política de retenção. **Status:** Pendente de aprovação.

## RF-007 — Consultar catálogo

- **Descrição/objetivo:** listar somente cursos publicados, com busca, categoria, nível e certificação. **Atores:** visitante, usuário.
- **Pré-condições:** nenhuma. **Fluxo principal:** aplicar filtros validados; ordenar; paginar por cursor; retornar resumo e contagens eficientes.
- **Alternativos:** sem resultados mostra estado vazio e remoção de filtros; consulta inválida é normalizada. **Pós-condições:** nenhum rascunho é exposto.
- **Regras:** RN-013 a RN-015. **Aceite:** CA-007. **Prioridade:** Must Have. **Dependências:** categorias e cursos. **Status:** Confirmado.

## RF-008 — Consultar detalhes do curso

- **Descrição/objetivo:** apresentar criador, descrição, objetivos, pré-requisitos, carga estimada, programa, materiais, módulos/aulas e situação de certificação. **Atores:** visitante, usuário.
- **Pré-condições:** curso publicado ou solicitante proprietário em preview. **Fluxo principal:** localizar slug; carregar versão visível; renderizar dados sanitizados.
- **Alternativos:** removido/privado retorna não encontrado sem vazar metadados. **Pós-condições:** usuário pode decidir inscrever-se.
- **Regras:** RN-016, RN-017. **Aceite:** CA-008. **Prioridade:** Must Have. **Dependências:** RF-007. **Status:** Confirmado.

## RF-009 — Inscrever-se gratuitamente

- **Descrição/objetivo:** criar inscrição individual sem pagamento. **Atores:** usuário autenticado.
- **Pré-condições:** curso publicado; sem inscrição ativa. **Fluxo principal:** confirmar inscrição; criar registro ativo idempotente; abrir primeira aula.
- **Alternativos:** inscrição existente é reutilizada; curso indisponível rejeita. **Pós-condições:** acesso à aprendizagem concedido.
- **Regras:** RN-018, RN-019. **Aceite:** CA-009. **Prioridade:** Must Have. **Dependências:** RF-001, RF-008. **Status:** Confirmado.

## RF-010 — Criar e editar curso próprio

- **Descrição/objetivo:** manter rascunho com título, slug, capa, descrição, objetivos, pré-requisitos, categoria, nível e carga estimada. **Atores:** usuário proprietário.
- **Pré-condições:** autenticado e termos aceitos. **Fluxo principal:** criar draft; editar campos permitidos; validar; salvar; registrar versão/data.
- **Alternativos:** slug duplicado, arquivo inválido ou edição alheia é rejeitada. **Pós-condições:** rascunho privado persistido.
- **Regras:** RN-020 a RN-023. **Aceite:** CA-010. **Prioridade:** Must Have. **Dependências:** RF-004, categorias. **Status:** Confirmado.

## RF-011 — Organizar módulos e aulas

- **Descrição/objetivo:** criar, editar e reordenar módulos/aulas do curso próprio. **Atores:** proprietário.
- **Pré-condições:** curso editável. **Fluxo principal:** incluir itens; atribuir posição transacional; reordenar; validar unicidade; salvar.
- **Alternativos:** conflito concorrente solicita recarga; módulo com aulas exige ação explícita antes da remoção. **Pós-condições:** estrutura consistente.
- **Regras:** RN-021, RN-024. **Aceite:** CA-011. **Prioridade:** Must Have. **Dependências:** RF-010. **Status:** Confirmado.

## RF-012 — Cadastrar videoaula externa

- **Descrição/objetivo:** associar URL permitida do YouTube sem aceitar HTML/iframe arbitrário. **Atores:** proprietário, YouTube.
- **Pré-condições:** aula própria. **Fluxo principal:** validar HTTPS/host/formato; extrair video ID; armazenar identificador e URL canônica; gerar embed internamente.
- **Alternativos:** URL inválida, privada, removida ou embed desativado mostra erro/indisponibilidade sem executar conteúdo. **Pós-condições:** referência segura armazenada.
- **Regras:** RN-025 a RN-028. **Aceite:** CA-012. **Prioridade:** Must Have. **Dependências:** RF-011. **Status:** Confirmado.

## RF-013 — Gerenciar materiais complementares

- **Descrição/objetivo:** associar links externos ou arquivos permitidos a uma aula. **Atores:** proprietário, aluno.
- **Pré-condições:** aula própria. **Fluxo principal:** informar título/URL; validar esquema e domínio; classificar tipo; salvar; abrir com proteção adequada.
- **Alternativos:** link quebrado/malicioso é bloqueado ou sinalizado; arquivo excedente rejeitado. **Pós-condições:** material disponível sem código arbitrário.
- **Regras:** RN-027, RN-029. **Aceite:** CA-013. **Prioridade:** Should Have. **Dependências:** RF-011, política de armazenamento. **Status:** Proposto.

## RF-014 — Visualizar, publicar e retirar curso

- **Descrição/objetivo:** preview privado e transições Draft → Published → Unpublished → Archived. **Atores:** proprietário.
- **Pré-condições:** curso próprio; para publicar, campos mínimos e ao menos uma aula válida. **Fluxo principal:** preview; checklist; publicar; opcionalmente retirar ou arquivar com confirmação.
- **Alternativos:** violações impedem publicação; curso com alunos é despublicado, não apagado; arquivamento preserva histórico. **Pós-condições:** estado e instante registrados.
- **Regras:** RN-030 a RN-034. **Aceite:** CA-014. **Prioridade:** Must Have. **Dependências:** RF-010 a RF-013. **Status:** Confirmado.

## RF-015 — Atualizar curso publicado

- **Descrição/objetivo:** permitir correções sem invalidar silenciosamente progresso/certificados. **Atores:** proprietário, alunos inscritos.
- **Pré-condições:** curso publicado próprio. **Fluxo principal:** editar versão de trabalho; classificar mudança; publicar nova revisão; manter referências históricas relevantes.
- **Alternativos:** mudança estrutural relevante exige aviso e pode demandar nova versão; dados usados em certificado são imutáveis. **Pós-condições:** revisão ativa rastreável.
- **Regras:** RN-035, RN-036. **Aceite:** CA-015. **Prioridade:** Should Have. **Dependências:** versionamento. **Status:** Pendente de aprovação.

## RF-016 — Continuar aprendizagem e registrar progresso

- **Descrição/objetivo:** abrir última aula, navegar e marcar conclusão manual. **Atores:** aluno inscrito.
- **Pré-condições:** inscrição ativa. **Fluxo principal:** carregar progresso próprio; abrir última aula; assistir/consultar; marcar concluída; recalcular percentual no servidor.
- **Alternativos:** desmarcar conforme regra; curso despublicado preserva acesso proposto; vídeo indisponível não conclui automaticamente. **Pós-condições:** progresso individual atualizado.
- **Regras:** RN-037 a RN-040. **Aceite:** CA-016. **Prioridade:** Must Have. **Dependências:** RF-009, RF-014. **Status:** Pendente de aprovação.

## RF-017 — Concluir curso

- **Descrição/objetivo:** determinar conclusão com aulas obrigatórias e avaliações exigidas. **Atores:** aluno, processo interno.
- **Pré-condições:** inscrição ativa. **Fluxo principal:** servidor verifica critérios da versão; registra conclusão imutável/idempotente.
- **Alternativos:** pendências são exibidas; mudanças posteriores não removem conclusão histórica sem decisão auditada. **Pós-condições:** inscrição concluída e elegibilidade calculada.
- **Regras:** RN-041, RN-042. **Aceite:** CA-017. **Prioridade:** Must Have. **Dependências:** RF-016, RF-020 quando aplicável. **Status:** Proposto.

## RF-018 — Criar avaliação simples

- **Descrição/objetivo:** proprietário cria avaliação com múltipla escolha ou verdadeiro/falso, opções, pontuação, tentativas, feedback e nota mínima. **Atores:** proprietário.
- **Pré-condições:** curso próprio. **Fluxo principal:** criar draft; adicionar questões/opções; marcar resposta correta em armazenamento protegido; configurar; ativar.
- **Alternativos:** configuração inconsistente impede ativação; edição após tentativas gera revisão. **Pós-condições:** avaliação válida associada.
- **Regras:** RN-043 a RN-046. **Aceite:** CA-018. **Prioridade:** Should Have. **Dependências:** RF-010. **Status:** Proposto.

## RF-019 — Realizar tentativa de avaliação

- **Descrição/objetivo:** entregar questões sem respostas corretas e registrar respostas do aluno. **Atores:** aluno inscrito.
- **Pré-condições:** avaliação ativa; tentativas disponíveis. **Fluxo principal:** servidor cria tentativa; frontend recebe projeção segura; aluno responde; envio fecha tentativa.
- **Alternativos:** expiração/reenvio é idempotente; tentativa excedente rejeitada. **Pós-condições:** tentativa pronta para correção confiável.
- **Regras:** RN-047 a RN-049. **Aceite:** CA-019. **Prioridade:** Should Have. **Dependências:** RF-018. **Status:** Proposto.

## RF-020 — Corrigir e consultar resultado

- **Descrição/objetivo:** corrigir no servidor, registrar nota/aprovação e exibir feedback permitido. **Atores:** processo interno, aluno.
- **Pré-condições:** tentativa enviada. **Fluxo principal:** função confiável compara respostas; calcula pontuação; persiste resultado; retorna resumo autorizado.
- **Alternativos:** tentativa inválida não é corrigida; reprocessamento não duplica resultado. **Pós-condições:** histórico próprio disponível sem gabarito indevido.
- **Regras:** RN-048 a RN-051. **Aceite:** CA-020. **Prioridade:** Should Have. **Dependências:** RF-019, Edge Function/RPC segura. **Status:** Proposto.

## RF-021 — Solicitar certificação do curso

- **Descrição/objetivo:** proprietário envia uma revisão do curso para análise de certificação. **Atores:** proprietário, responsável por certificação.
- **Pré-condições:** curso publicado e requisitos mínimos definidos. **Fluxo principal:** congelar referência da revisão; fornecer carga/critério; enviar solicitação; registrar status.
- **Alternativos:** solicitação duplicada ou incompleta é rejeitada; ajustes geram nova submissão. **Pós-condições:** pedido pendente auditável.
- **Regras:** RN-052 a RN-054. **Aceite:** CA-021. **Prioridade:** Could Have. **Dependências:** política institucional aprovada. **Status:** Pendente de aprovação.

## RF-022 — Analisar autorização de certificação

- **Descrição/objetivo:** responsável autorizado aprova ou recusa com justificativa e histórico. **Atores:** responsável por certificação.
- **Pré-condições:** permissão específica e solicitação pendente. **Fluxo principal:** analisar snapshot mínimo; registrar decisão, escopo, critérios e validade.
- **Alternativos:** conflito de interesse encaminha a outro responsável; revogação exige motivo e não apaga histórico. **Pós-condições:** curso/revisão autorizado ou recusado.
- **Regras:** RN-055 a RN-058. **Aceite:** CA-022. **Prioridade:** Could Have. **Dependências:** RF-021, permissões. **Status:** Pendente de aprovação.

## RF-023 — Emitir e validar certificado

- **Descrição/objetivo:** emitir PDF com snapshot imutável, identificador/código não enumerável e página pública de validação mínima. **Atores:** aluno elegível, processo autorizado, visitante.
- **Pré-condições:** conclusão elegível e autorização vigente. **Fluxo principal:** servidor valida; cria snapshot; emite uma vez; disponibiliza PDF; valida código exibindo dados mínimos e validade.
- **Alternativos:** código inválido não revela dados; revogado mostra situação e motivo público genérico. **Pós-condições:** certificado auditável e não alterado por edições futuras.
- **Regras:** RN-059 a RN-064. **Aceite:** CA-023. **Prioridade:** Could Have. **Dependências:** RF-017, RF-022. **Status:** Pendente de aprovação.

## RF-024 — Denunciar conteúdo ou perfil

- **Descrição/objetivo:** registrar denúncia categorizada de curso, aula ou perfil. **Atores:** usuário autenticado.
- **Pré-condições:** alvo existente/visível. **Fluxo principal:** escolher categoria; descrever opcionalmente; confirmar; criar denúncia sem notificar publicamente o autor.
- **Alternativos:** duplicidade/spam é limitado; denúncia de segurança/direitos autorais recebe orientação própria. **Pós-condições:** fila restrita criada.
- **Regras:** RN-065 a RN-067. **Aceite:** CA-024. **Prioridade:** Must Have. **Dependências:** autenticação, política. **Status:** Confirmado.

## RF-025 — Moderar denúncia

- **Descrição/objetivo:** responsável específico analisa, oculta/suspende quando proporcional e registra decisão. **Atores:** responsável por moderação.
- **Pré-condições:** permissão e denúncia aberta. **Fluxo principal:** acessar dados mínimos; analisar; decidir; justificar; notificar partes quando seguro; fechar.
- **Alternativos:** sem fundamento encerra sem sanção; urgência permite ocultação temporária revisável; contestação reabre para outro responsável quando possível. **Pós-condições:** ação e histórico imutável registrados.
- **Regras:** RN-068 a RN-073. **Aceite:** CA-025. **Prioridade:** Must Have. **Dependências:** RF-024, permissões. **Status:** Proposto.

## RF-026 — Gerenciar permissões restritas

- **Descrição/objetivo:** conceder/revogar permissões independentes de certificação e moderação, sem papel administrador genérico. **Atores:** processo interno autorizado.
- **Pré-condições:** autoridade previamente configurada fora do fluxo comum. **Fluxo principal:** validar concessor; escolher permissão/escopo; registrar concessão temporal; auditar.
- **Alternativos:** autoelevação, concessão além do escopo ou último responsável exigem bloqueio/revisão. **Pós-condições:** privilégio mínimo vigente.
- **Regras:** RN-074 a RN-077. **Aceite:** CA-026. **Prioridade:** Must Have. **Dependências:** governança da instalação. **Status:** Pendente de aprovação.

## RF-027 — Consultar áreas pessoais

- **Descrição/objetivo:** apresentar cursos em andamento/concluídos, cursos criados e certificados próprios. **Atores:** usuário autenticado.
- **Pré-condições:** sessão válida. **Fluxo principal:** consultar dados próprios paginados; mostrar estados vazios e continuidade.
- **Alternativos:** item indisponível mantém registro histórico seguro. **Pós-condições:** nenhuma informação de terceiros é exposta.
- **Regras:** RN-007, RN-078. **Aceite:** CA-027. **Prioridade:** Must Have. **Dependências:** inscrições/cursos/certificados. **Status:** Confirmado.

## RF-028 — Exibir perfil público

- **Descrição/objetivo:** mostrar username, nome/foto/biografia públicos e cursos publicados conforme preferências. **Atores:** visitante, usuário.
- **Pré-condições:** perfil público ativo. **Fluxo principal:** buscar username; projetar somente campos públicos; paginar cursos.
- **Alternativos:** privado/suspenso retorna visão mínima ou não encontrado. **Pós-condições:** e-mail, progresso e consentimentos nunca aparecem.
- **Regras:** RN-006 a RN-009. **Aceite:** CA-028. **Prioridade:** Should Have. **Dependências:** RF-004. **Status:** Proposto.

## RF-029 — Arquivar ou excluir conteúdo próprio

- **Descrição/objetivo:** permitir descarte seguro conforme relacionamentos. **Atores:** proprietário.
- **Pré-condições:** propriedade confirmada. **Fluxo principal:** avaliar dependências; sem histórico, permitir exclusão controlada; com inscrições/tentativas/certificados, arquivar ou anonimizar sem cascata destrutiva.
- **Alternativos:** ação indevida é negada; retenção legal/governança prevalece. **Pós-condições:** integridade e histórico mantidos.
- **Regras:** RN-033, RN-036, RN-079. **Aceite:** CA-029. **Prioridade:** Should Have. **Dependências:** política de retenção. **Status:** Pendente de aprovação.

## RF-030 — Registrar auditoria de operações críticas

- **Descrição/objetivo:** registrar concessões, certificação, emissão/revogação, moderação e mudanças críticas sem segredos. **Atores:** processos internos autorizados.
- **Pré-condições:** operação crítica. **Fluxo principal:** executar transação; gravar ator, ação, alvo, instante, resultado e metadados minimizados.
- **Alternativos:** falha de auditoria aborta operação quando necessária à responsabilização. **Pós-condições:** log somente leitura disponível a investigação autorizada.
- **Regras:** RN-080, RN-081. **Aceite:** CA-030. **Prioridade:** Must Have. **Dependências:** funções confiáveis. **Status:** Proposto.

## Fora do escopo do MVP

Pagamentos, assinaturas, cursos premium, vídeo próprio, IA corretora, vigilância de estudantes, painel administrativo tradicional e multitenancy têm classificação **Won't Have / Fora do escopo**.
