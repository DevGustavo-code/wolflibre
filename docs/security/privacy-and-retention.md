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

E-mail permanece somente no Supabase Auth e não é consultado pelas telas de perfil. A UI permite nome de usuário, nome de exibição e biografia, mas não publica nem altera `is_public`; avatar aguarda PD-004. Termos/privacidade vêm da configuração White Label e exibem aviso provisório quando URL/versão estão ausentes. Nenhum aceite é registrado: o RPC foi bloqueado por migração incremental enquanto PD-002 estiver pendente. Cache privado é limpo no logout/troca de identidade.

## Encerramento e portabilidade

Cada instalação publica operador, contato, termos, privacidade e repositório. No sunset, oferecer exportação dos dados do próprio usuário quando tecnicamente viável, definir prazo e destruir/anonymizar segundo política. Validação de certificado pode migrar um registro mínimo assinado/exportável; a alternativa concreta é PD-015.
