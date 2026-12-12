# Casos de uso

## CU-001 — Primeiro acesso e autenticação

**Atores:** visitante, Google, Supabase Auth. **Pré-condições:** provedor/termos configurados. **Fluxo:** iniciar OAuth → validar callback → aceitar termos → criar perfil mínimo → ir ao destino. **Exceções:** cancelamento, callback inválido, provedor indisponível. **Pós-condição:** sessão válida. **Requisitos:** RF-001, RF-005. **Estado:** Google exclusivo pendente.

## CU-002 — Descobrir e inscrever-se em curso

**Atores:** visitante/usuário. **Fluxo:** pesquisar/filtrar → abrir detalhe → autenticar se necessário → inscrever gratuitamente. **Exceções:** vazio, curso retirado, inscrição existente. **Pós-condição:** inscrição ativa única. **Requisitos:** RF-007 a RF-009. **Estado:** Confirmado.

## CU-003 — Criar e publicar curso

**Ator:** proprietário. **Fluxo:** criar draft → preencher metadados → módulos/aulas → vídeo/material → preview/checklist → publicar. **Exceções:** validações, conflito ou conteúdo externo inválido. **Pós-condição:** curso publicado sem aprovação prévia geral. **Requisitos:** RF-010 a RF-014. **Estado:** Confirmado/Proposto nos limites.

## CU-004 — Atualizar ou retirar curso

**Ator:** proprietário. **Fluxo:** abrir revisão → alterar → avaliar impacto → publicar revisão ou unpublish/archive. **Exceções:** inscritos/certificados impedem exclusão destrutiva. **Pós-condição:** histórico preservado. **Requisitos:** RF-015, RF-029. **Estado:** Pendente.

## CU-005 — Continuar e concluir aprendizagem

**Ator:** aluno inscrito. **Fluxo:** abrir última aula → navegar → marcar conclusões → cumprir avaliações → servidor concluir curso. **Exceções:** vídeo indisponível, curso despublicado, pendência. **Pós-condição:** progresso/conclusão próprios. **Requisitos:** RF-016, RF-017. **Estado:** Proposto.

## CU-006 — Criar avaliação

**Ator:** proprietário. **Fluxo:** configurar → criar questões/opções/gabarito protegido → validar → ativar revisão. **Exceções:** total zero, gabarito ausente, tentativa histórica. **Pós-condição:** avaliação segura ativa. **Requisitos:** RF-018. **Estado:** Proposto.

## CU-007 — Realizar e corrigir avaliação

**Atores:** aluno, processo confiável. **Fluxo:** abrir tentativa → responder sem gabarito → enviar → corrigir no servidor → consultar resultado. **Exceções:** tentativas esgotadas, reenvio, fraude. **Pós-condição:** resultado imutável. **Requisitos:** RF-019, RF-020. **Estado:** Proposto.

## CU-008 — Solicitar e decidir certificação

**Atores:** proprietário, responsável por certificação. **Fluxo:** submeter revisão → analisar dados mínimos → aprovar/recusar com justificativa. **Exceções:** conflito, incompletude, revogação. **Pós-condição:** decisão auditada. **Requisitos:** RF-021, RF-022. **Estado:** Pendente.

## CU-009 — Emitir e validar certificado

**Atores:** aluno, processo autorizado, visitante. **Fluxo:** verificar elegibilidade → emitir snapshot/PDF/código → baixar → validar publicamente. **Exceções:** inválido/revogado/sem autorização. **Pós-condição:** evidência imutável e verificável. **Requisitos:** RF-023. **Estado:** Pendente.

## CU-010 — Denunciar e moderar

**Atores:** usuário, responsável por moderação. **Fluxo:** denunciar → limitar spam → analisar → ação proporcional → notificar/contestar. **Exceções:** improcedente, urgência, conflito. **Pós-condição:** decisão auditada, sem punição por contagem. **Requisitos:** RF-024, RF-025. **Estado:** Proposto.

## CU-011 — Gerenciar perfil e conta

**Ator:** usuário. **Fluxo:** editar perfil/preferências → consultar áreas pessoais → solicitar exclusão. **Exceções:** validação, retenção, perfil privado. **Pós-condição:** minimização e escolhas aplicadas. **Requisitos:** RF-004, RF-006, RF-027, RF-028. **Estado:** Proposto.

## CU-012 — Conceder permissão restrita

**Ator:** processo interno autorizado. **Fluxo:** autenticar autoridade → escolher permissão/escopo/vigência → conceder → auditar/revogar. **Exceções:** autoelevação, excesso de escopo. **Pós-condição:** privilégio mínimo. **Requisitos:** RF-026, RF-030. **Estado:** Pendente.
