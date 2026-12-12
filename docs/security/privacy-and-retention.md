# Privacidade e retenção

Documento técnico proposto, não parecer jurídico. Bases legais, prazos e textos finais dependem de validação aplicável à instalação.

| Classe | Exemplos | Visibilidade | Retenção proposta / ação |
|---|---|---|---|
| Pública opcional | username, nome, foto, bio, cursos publicados | conforme preferência | enquanto perfil ativo; remover/anonymizar na exclusão |
| Conta privada | Supabase user ID, e-mail no Auth, preferências | próprio/processo mínimo | conta ativa + prazo operacional aprovado |
| Educacional | inscrições, progresso, tentativas, resultados | próprio; função; suporte escopado | durante conta/curso + prazo para histórico, PD-012 |
| Consentimento | versão/finalidade/data | próprio/auditoria | prazo jurídico a aprovar |
| Certificação | snapshot, decisão, certificado | restrito; validação pública mínima | longa duração/arquivo conforme emissor, PD-013 |
| Moderação | denúncia, evidência, decisão | moderadores escopados | prazo proporcional e jurídico, PD-012 |
| Segurança/auditoria | ator, ação, alvo, resultado | investigação escopada | janela definida por risco/capacidade, PD-012 |

## Direitos e operações

Fornecer consulta/correção de perfil, exportação futura, retirada de consentimento quando aplicável e solicitação de exclusão. Antes de apagar, classificar FKs: apagar configuração efêmera; anonimizar autoria quando permitido; preservar certificado/auditoria/moderação somente com finalidade e acesso restrito. Backups expiram pelo ciclo próprio e não são usados para restaurar conta excluída salvo desastre documentado.

## Minimização

Não solicitar documento, telefone, endereço, data de nascimento ou nome civil no MVP. Certificação pode exigir nome do certificado, mas coleta e validação dependem de política autorizada. Não registrar tokens, gabaritos, URLs assinadas, texto integral desnecessário, IP completo ou payloads pessoais em logs.

## Controles da Sprint 3

E-mail permanece no Supabase Auth. Nome completo e telefone ficam em `user_private_profiles`, acessível apenas pelo titular; telefone não autentica. `profiles` nasce privado e somente nome de exibição, biografia e avatar por iniciais podem compor a projeção pública após opt-in. `avatar_url` permanece sem grants no MVP e fotos Google não são importadas. Termos/privacidade vêm da configuração White Label; cadastro público falha fechado sem operador, contato, URLs e versões oficiais. A decisão PD-002 foi aprovada, mas os textos jurídicos não: nenhum aceite é automático e a gravação só pode ser reabilitada após a configuração oficial. Cache privado é limpo no logout/troca de identidade.

## Encerramento e portabilidade

Cada instalação publica operador, contato, termos, privacidade e repositório. No sunset, oferecer exportação dos dados do próprio usuário quando tecnicamente viável, definir prazo e destruir/anonymizar segundo política. Validação de certificado pode migrar um registro mínimo assinado/exportável; a alternativa concreta é PD-015.
