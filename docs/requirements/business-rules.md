# Regras de negócio

Regras **Confirmadas** decorrem do escopo fornecido; as demais exigem aprovação. Nenhum identificador deve ser reutilizado.

| ID | Regra | Requisitos | Estado |
|---|---|---|---|
| RN-001 | Uma conta pode aprender e criar; não há papéis rígidos de aluno/professor. | RF-001, RF-010 | Confirmado |
| RN-002 | Operações sujeitas a termos exigem aceite explícito da versão vigente definida pela instalação. | RF-001, RF-005 | Confirmado |
| RN-003 | Sessão inválida/expirada perde acesso privado imediatamente. | RF-002 | Confirmado |
| RN-004 | O MVP oferece Google OAuth e e-mail/senha exclusivamente pelo Supabase Auth; telefone não autentica e nenhuma credencial é armazenada pelo WolfLibre. | RF-001, RF-003 | Confirmado |
| RN-005 | Cadastro, reenvio e recuperação não revelam se um e-mail possui conta. | RF-003 | Confirmado |
| RN-006 | E-mail, telefone, nome completo, consentimentos, preferências privadas e progresso nunca integram perfil público. | RF-004, RF-028 | Confirmado |
| RN-007 | Cursos próprios/em andamento/concluídos e certificados são privados por padrão. | RF-004, RF-027 | Proposto |
| RN-008 | Perfil é privado por padrão; somente nome de exibição, biografia e avatar por iniciais são públicos após opção explícita. | RF-004, RF-028 | Confirmado |
| RN-009 | Perfil público usa identificador único não baseado em e-mail. | RF-004, RF-028 | Proposto |
| RN-010 | Consentimento registra finalidade, versão e instante de modo append-only; nunca é presumido ou marcado automaticamente. | RF-005 | Confirmado |
| RN-011 | Exclusão de conta exige reautenticação e confirmação dos efeitos. | RF-006 | Proposto |
| RN-012 | Conteúdo/histórico com obrigação de retenção é anonimizado ou atribuído a conta removida, não destruído automaticamente. | RF-006 | Pendente de aprovação |
| RN-013 | Catálogo público contém apenas cursos em estado Published e não ocultos pela moderação. | RF-007 | Confirmado |
| RN-014 | Busca inicial usa texto normalizado e paginação por cursor; relevância seguida de atualização é a ordenação proposta. | RF-007 | Proposto |
| RN-015 | Filtros permitidos: categoria, nível e certificação autorizada. | RF-007 | Confirmado |
| RN-016 | Detalhe público nunca expõe conteúdo privado, respostas corretas ou dados privados do criador. | RF-008 | Confirmado |
| RN-017 | Carga horária comunitária é estimada; somente carga certificada é validada pela entidade autorizadora. | RF-008, RF-022 | Proposto |
| RN-018 | Toda inscrição é gratuita e única por usuário/curso. | RF-009 | Confirmado |
| RN-019 | Reinscrição não duplica progresso; política de cancelamento é PD-006. | RF-009 | Proposto |
| RN-020 | Curso nasce em Draft e pertence ao criador autenticado. | RF-010 | Confirmado |
| RN-021 | Só o proprietário edita estrutura/conteúdo, salvo ação moderadora restrita que não transfere autoria. | RF-010, RF-011 | Confirmado |
| RN-022 | Slug é único, estável enquanto publicado e não contém dados pessoais. | RF-010 | Proposto |
| RN-023 | Capa aceita apenas tipos/tamanhos aprovados, com nome aleatório e sem conteúdo ativo. | RF-010 | Proposto |
| RN-024 | Posições de módulos/aulas são únicas por contêiner e reordenadas transacionalmente. | RF-011 | Proposto |
| RN-025 | YouTube é o único provedor de vídeo do MVP; vídeo não é armazenado pela plataforma. | RF-012 | Confirmado |
| RN-026 | Somente URLs HTTPS de hosts YouTube permitidos viram IDs canônicos; HTML/iframe do usuário é proibido. | RF-012 | Confirmado |
| RN-027 | Conteúdo externo indisponível não executa fallback inseguro e deve ser sinalizado ao criador/aluno. | RF-012, RF-013 | Proposto |
| RN-028 | O embed deve aplicar parâmetros de privacidade e CSP; ainda há rastreamento de terceiro a informar. | RF-012 | Proposto |
| RN-029 | Materiais usam HTTPS, `noopener/noreferrer` e lista de tipos; links são revalidados quando acessados conforme viabilidade. | RF-013 | Proposto |
| RN-030 | Publicação é comunitária e não depende de aprovação prévia geral. | RF-014 | Confirmado |
| RN-031 | Publicar exige título, descrição, objetivo, categoria, nível, carga estimada e ao menos uma aula válida. | RF-014 | Proposto |
| RN-032 | Estados de curso são Draft, Published, Unpublished e Archived; moderação/certificação são dimensões separadas. | RF-014 | Confirmado |
| RN-033 | Archived não volta diretamente a Published sem restauração explícita e validação. | RF-014, RF-029 | Proposto |
| RN-034 | Unpublish remove descoberta pública, preservando histórico e política de acesso de inscritos. | RF-014 | Pendente de aprovação |
| RN-035 | Mudança em curso publicado cria revisão rastreável; mudança material deve informar alunos. | RF-015 | Proposto |
| RN-036 | Progresso, tentativas e certificados referenciam a revisão relevante; nunca sofrem cascata destrutiva. | RF-015, RF-029 | Proposto |
| RN-037 | Conclusão de aula no MVP é confirmação manual; reprodução não prova aprendizagem. | RF-016 | Proposto |
| RN-038 | Percentual é calculado no servidor por aulas obrigatórias da revisão, não enviado pelo cliente. | RF-016 | Proposto |
| RN-039 | Última aula pertence ao próprio usuário e curso inscrito. | RF-016 | Confirmado |
| RN-040 | Aluno inscrito mantém acesso proposto à revisão iniciada após unpublish, exceto segurança/direitos. | RF-016 | Pendente de aprovação |
| RN-041 | Conclusão exige todas as aulas obrigatórias e avaliações obrigatórias aprovadas. | RF-017 | Proposto |
| RN-042 | Conclusão é idempotente e registra revisão/data; não é removida silenciosamente. | RF-017 | Proposto |
| RN-043 | Tipos iniciais: múltipla escolha de resposta única e verdadeiro/falso. | RF-018 | Proposto |
| RN-044 | Nota mínima, tentativas e obrigatoriedade têm limites aprovados por avaliação. | RF-018 | Pendente de aprovação |
| RN-045 | Questão vale pontuação não negativa; total deve ser maior que zero. | RF-018 | Proposto |
| RN-046 | Alterar gabarito após tentativa cria revisão, preservando correções históricas. | RF-018 | Proposto |
| RN-047 | Frontend nunca recebe `is_correct` ou equivalente durante tentativa. | RF-019 | Confirmado |
| RN-048 | Correção ocorre em função/RPC confiável e usa snapshot da revisão. | RF-019, RF-020 | Confirmado |
| RN-049 | Tentativa possui início, envio e estado; envio é único/idempotente. | RF-019 | Proposto |
| RN-050 | Feedback pode explicar após envio, mas exposição do gabarito é configurável e nunca durante tentativa. | RF-020 | Proposto |
| RN-051 | Resultado pertence somente ao aluno, salvo acesso mínimo autorizado para suporte/auditoria. | RF-020 | Confirmado |
| RN-052 | Qualquer criador pode solicitar; certificação não é automática nem presumida. | RF-021 | Confirmado |
| RN-053 | Solicitação referencia revisão imutável e critérios/carga submetidos. | RF-021 | Proposto |
| RN-054 | Apenas uma solicitação ativa por curso/revisão/entidade. | RF-021 | Proposto |
| RN-055 | Aprovar/recusar exige permissão específica de certificação e justificativa. | RF-022 | Confirmado |
| RN-056 | Certificação e moderação são permissões independentes. | RF-022, RF-026 | Confirmado |
| RN-057 | Responsável vê somente dados necessários à análise, não dados irrestritos de usuários. | RF-022 | Confirmado |
| RN-058 | Revogação de autorização não altera silenciosamente certificados já emitidos; efeito depende de política registrada. | RF-022 | Pendente de aprovação |
| RN-059 | Certificado só é emitido para conclusão elegível sob autorização válida. | RF-023 | Confirmado |
| RN-060 | Snapshot contém participante, curso, carga validada, datas, emissor autorizado, responsável, ID e validade. | RF-023 | Proposto |
| RN-061 | Edição futura de perfil/curso não muda snapshot emitido. | RF-023 | Confirmado |
| RN-062 | Código de autenticidade é aleatório, não enumerável e não contém dados pessoais. | RF-023 | Proposto |
| RN-063 | Validação pública revela apenas dados mínimos aprovados; opção de confirmação adicional é PD-010. | RF-023 | Pendente de aprovação |
| RN-064 | Revogação de certificado exige permissão, motivo, data e auditoria; registro não é apagado. | RF-023 | Proposto |
| RN-065 | Denúncia exige autenticação, categoria e alvo; descrição é opcional e tratada como conteúdo não confiável. | RF-024 | Proposto |
| RN-066 | Quantidade de denúncias nunca gera punição automática. | RF-024, RF-025 | Confirmado |
| RN-067 | Limitação anti-spam não impede canal específico de segurança/direitos autorais. | RF-024 | Proposto |
| RN-068 | Moderador atua somente no escopo da permissão e acessa o mínimo necessário. | RF-025 | Confirmado |
| RN-069 | Ações disponíveis: nenhuma ação, aviso, ocultação temporária, suspensão de publicação e encaminhamento. | RF-025 | Proposto |
| RN-070 | Remoção por direitos autorais segue processo documentado e preserva evidência restrita. | RF-025 | Pendente de aprovação |
| RN-071 | Contestação não é decidida exclusivamente pelo mesmo responsável quando houver alternativa. | RF-025 | Proposto |
| RN-072 | Autor é notificado da decisão salvo risco de segurança/privacidade. | RF-025 | Proposto |
| RN-073 | Moderação não edita conteúdo como se fosse o autor. | RF-025 | Confirmado |
| RN-074 | Não existe papel `admin` universal; privilégios são permissões explícitas e separadas. | RF-026 | Confirmado |
| RN-075 | Usuário não concede permissão a si próprio nem acima do próprio escopo. | RF-026 | Proposto |
| RN-076 | Concessão/revogação registra concessor, escopo, validade e motivo. | RF-026 | Proposto |
| RN-077 | Operação bootstrap da primeira autoridade é procedimento de instalação, fora do frontend comum. | RF-026 | Proposto |
| RN-078 | Listas pessoais são paginadas e sempre filtradas por `auth.uid()`. | RF-027 | Confirmado |
| RN-079 | Exclusão física só ocorre sem dependências históricas e por função controlada; caso contrário, arquiva. | RF-029 | Proposto |
| RN-080 | Auditoria é append-only para clientes e minimiza payload, IP e dados pessoais. | RF-030 | Proposto |
| RN-081 | Operações críticas falham fechadas quando sua auditoria obrigatória não pode ser persistida. | RF-030 | Proposto |

## Regras expressamente fora do escopo

Pagamento, preço, assinatura, comissão, curso premium, aprovação editorial prévia universal, pontuação social automática, punição por contagem de denúncias, multitenancy e administrador irrestrito não serão modelados.
