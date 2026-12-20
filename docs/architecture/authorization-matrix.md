# Matriz de autorização

**Autenticação expandida:** a UI consulta/atualiza apenas perfil, contato privado e configuração próprios e nunca envia `user_id` ou privilégios. Perfil público depende de `is_public`; e-mail, nome completo e telefone nunca integram essa projeção. O RPC de consentimento permanece revogado até documentos oficiais serem configurados. As garantias da migração 009 continuam preparadas, não homologadas por execução PostgreSQL/RLS.

**U** = usuário autenticado sobre dados próprios; **P** = proprietário do recurso; **C** = permissão de certificação; **M** = permissão de moderação; **I** = processo interno autenticado/autorizado. Ausência significa negar. Toda decisão é aplicada em RLS/função, nunca apenas na UI.

| Recurso | Operação | Visitante | U | P | C | M | I |
|---|---|---:|---:|---:|---:|---:|---:|
| Perfil público | Read | ✓ | ✓ | ✓ | mínimo | mínimo | mínimo |
| Perfil privado | Read/Update | — | próprio | próprio | — | — | suporte escopado |
| Conta/consentimento | Read | — | próprio; gravação bloqueada até documentos oficiais configurados | — | — | — | retenção escopada |
| Dados cadastrais privados | Read/Update | — | somente próprio | — | — | — | suporte excepcional auditado e fora da API pública |
| Perfil público opt-in | Read | somente se público | público ou próprio | — | — | — | — |
| Categoria ativa | Read | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Categoria | Create/Update/Delete | — | — | — | — | — | processo governado |
| Curso Draft/Unpublished | CRUD | — | — | ✓ | somente snapshot submetido | somente caso denunciado | manutenção escopada |
| Curso Published | Read | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Curso | Publish/Unpublish/Archive | — | — | ✓ | — | M somente suspensão | correção autorizada |
| Módulo/aula/material | C/U/D | — | — | ✓ | — | M não edita autoria | manutenção escopada |
| Conteúdo publicado | Read | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Inscrição | Create/Read/Update | — | próprio | — | — | — | cálculo escopado |
| Progresso | C/R/U | — | próprio | — | — | — | cálculo/recuperação |
| Avaliação Draft | CRUD | — | — | ✓ | snapshot mínimo | caso denunciado | — |
| Questão sem gabarito | Read | — | inscrito em tentativa | ✓ | snapshot | caso | função |
| Gabarito | Read | — | — | P fora de tentativa | — | — | correção confiável |
| Tentativa/resposta | C/R | — | próprio | agregados, não respostas pessoais por padrão | — | caso excepcional | correção |
| Solicitação certificação | Create/Read | — | — | própria | ✓ | — | ✓ |
| Decisão certificação | Approve/Reject/Revoke | — | — | — | ✓ | — | função transacional |
| Certificado | Create | — | — | — | — | — | emissão autorizada |
| Certificado próprio/PDF | Read | — | próprio | — | mínimo | — | emissão |
| Validação de certificado | Read mínimo | ✓ por código | ✓ | ✓ | ✓ | ✓ | ✓ |
| Denúncia | Create/Read | — | cria; lê status próprio proposto | — | — | ✓ | triagem |
| Ação de moderação | Create/Read/Revoke | — | — | alvo recebe decisão mínima | — | ✓ | função transacional |
| Permissão | Read | — | própria | — | própria | própria | gestão governada |
| Permissão | Create/Revoke | — | — | — | — | — | bootstrap/processo autorizado |
| Auditoria | Create | — | — | — | — | — | função/trigger |
| Auditoria | Read | — | — | — | escopo próprio | escopo próprio | investigação escopada |
| Auditoria | Update/Delete | — | — | — | — | — | — |

## Separação entre papel, permissão e propriedade

- `authenticated` é estado de sessão, não poder administrativo.
- propriedade (`owner_id = auth.uid()`) autoriza somente o recurso próprio;
- `permissions` nomeia capacidades pequenas (`certification.review`, `moderation.review`); `user_permissions` define escopo e vigência;
- funções internas verificam JWT, permissão, ownership, estado e parâmetros; `service_role` fica apenas em ambiente controlado e não substitui essas verificações;
- o bootstrap inicial é procedimento documentado de instalação, com auditoria, fora da aplicação comum.
