# Modelo de ameaças

## Escopo e ativos

Ativos: identidade/sessão, dados de perfil, conteúdo não publicado, progresso, respostas/resultados, decisões, certificados, permissões, auditoria e disponibilidade comunitária. Fronteiras: navegador não confiável → CDN; navegador → Supabase; Edge Functions → banco/terceiros; embeds/links → YouTube e sites externos.

## Ameaças e controles

| Ameaça | Impacto | Controles propostos | Teste/evidência |
|---|---|---|---|
| IDOR/Broken Access Control | dados/edição alheios | RLS por ownership/join, IDs não bastam, testes A/B | CT-015, CT-022, CT-029 |
| Escalonamento de privilégio | certificação/moderação indevida | permissões granulares, sem `is_admin`, bootstrap auditado | CT-043–CT-046 |
| Mass assignment | troca de owner/status/score | schemas explícitos, grants mínimos, funções | CT-018, CT-030 |
| XSS armazenado | sessão/usuários comprometidos | React escaping, sem HTML/iframe, sanitização se rich text futuro, CSP | CT-017 |
| Link malicioso/tabnabbing | phishing | HTTPS, validação, aviso externo, noopener/noreferrer | CT-016 |
| OAuth/redirect abuse | sequestro de sessão | state/PKCE do SDK, allowlist de redirect, URL interna | CT-002 |
| Exposição do gabarito | fraude | tabela/view separada, RLS, correção server-side | CT-027–CT-030 |
| Manipulação de progresso | conclusão fraudulenta | pertencimento e cálculo server-side, auditoria | CT-022–CT-024 |
| Emissão indevida | fraude institucional | autorização/revisão/snapshot, função idempotente, código aleatório | CT-033–CT-038 |
| Abuso/DoS/spam | custo/indisponibilidade | rate limit, paginação, cotas, idempotência, filas | CT-041 |
| Upload malicioso | XSS/malware/custo | allowlist MIME real, tamanho, nome aleatório, bucket isolado | testes Storage futuros |
| SSRF | rede interna | não buscar URL arbitrária; allowlist/provider; egress control | integração negativa |
| Vazamento em logs | privacidade | logging estruturado, redact, payload mínimo | revisão/scan |
| Supply chain | execução comprometida | lockfile, Dependabot, CI mínima, revisão de actions | CI/audit |
| Terceiros/YouTube | rastreamento/indisponibilidade | consentimento/aviso, privacy embed, fallback, sem prova por playback | E2E/falha |

## Abuso de negócio

Publicação de spam, plágio, engenharia social, denúncias coordenadas, tentativa automatizada e falsificação de certificado são tratados por rate limit, denúncia, revisão humana proporcional, histórico e validação criptograficamente imprevisível. Contagens isoladas nunca punem.

## Riscos residuais

Serviços gratuitos podem limitar logs, backup e proteção avançada; conteúdo externo pode rastrear e desaparecer; identidade Google cria dependência e barreira de acesso; responsáveis humanos podem abusar de permissões. Esses riscos exigem monitoramento, exportação, separação de deveres e decisões PD-001/PD-011/PD-014.

## Controles materializados na Sprint 2

RLS/ownership, grants por coluna, `FORCE RLS`, constraints entre revisão/aula/inscrição, separação do gabarito, ausência de `is_admin`, helpers com `search_path` vazio, estruturas privilegiadas sem API cliente e logs append-only por grants. Os testes negativos foram escritos, mas aguardam execução em Docker/CI; estes controles ainda precisam de comprovação dinâmica.

## Controles materializados na Sprint 3

Cliente PKCE oficial, callback sem detecção implícita de tokens, retorno interno normalizado, respostas neutras contra enumeração, feature flags fechadas, recuperação marcada, limpeza de cache no logout/troca de usuário, schemas explícitos e updates sem identificador/campos privilegiados. A migração 009 acrescenta uma função `SECURITY DEFINER` restrita para contato privado; `record_consent` permanece bloqueada até configuração oficial. Testes isolados cobrem esses controles de frontend; OAuth/SMTP reais, CSP final e RLS continuam riscos não homologados.
