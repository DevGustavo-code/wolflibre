# Decisões pendentes

Somente o responsável/governança competente pode transformar estes itens em Confirmado. Registrar decisão, data, participantes autorizados e documentos impactados; não apagar o histórico.

**Impacto das Sprints 2–3:** PD-008/PD-009/PD-010–PD-015 mantêm publicação material, tentativas/correção, certificação/emissão e bootstrap sem API pública. PD-020 impediu `reports`/`moderation_actions`. PD-001 mantém Google como opt-in; PD-002 mantém cadastro público e registro de consentimento bloqueados; PD-003/PD-004 mantêm perfil privado e avatar sem edição. Nenhuma decisão foi marcada como aprovada.

| ID | Decisão necessária | Recomendação atual | Bloqueia |
|---|---|---|---|
| PD-001 | Google exclusivo no MVP? | Simplicidade favorece Google, mas manter caminho futuro magic link por acessibilidade/independência. | Auth Sprint 3 |
| PD-002 | Versão/texto/base dos termos e privacidade | Definir operador e revisão jurídica antes de cadastro. | RF-005 |
| PD-003 | Campos públicos por padrão | Privado por padrão, opt-in granular. | Perfis |
| PD-004 | Formatos/tamanho de avatar/capa | WebP/PNG/JPEG otimizados; números após cotas/UX. | Storage |
| PD-005 | Níveis/categorias oficiais | Vocabulário pequeno governado, não livre no MVP. | Catálogo |
| PD-006 | Cancelamento/reinscrição | Preservar progresso e reativar. | Inscrições |
| PD-007 | Acesso após Unpublish | Manter para inscritos na revisão, exceto segurança/direitos. | Cursos/aprendizagem |
| PD-008 | Limiar de “mudança material” e versionamento | Nova revisão para estrutura/critérios; correção textual simples na atual com log. | Sprint 2/5 |
| PD-009 | Limites de tentativas/feedback/gabarito | Configuração com tetos; nunca gabarito durante tentativa. | Avaliações |
| PD-010 | Dados na validação pública do certificado | Mínimos + confirmação adicional para nome completo. | Certificação |
| PD-011 | Autoridade e bootstrap de C/M | Procedimento manual auditado e separação de deveres. | Permissões |
| PD-012 | Prazos de retenção por classe | Definir com validação jurídica e capacidade. | Conta/moderação/logs |
| PD-013 | Emissor, validade, assinatura e revogação | Não implementar antes de autorização institucional específica. | Certificação |
| PD-014 | RPO/RTO e mecanismo de backup | Definir após verificar plano/provedor e ensaiar restore. | Operação |
| PD-015 | Validação de certificados após sunset | Export verificável/assinado ou arquivo sucessor; escolher formato/chaves. | Continuidade |
| PD-016 | Limites de campos, paginação e uploads | Medir UX/cotas e registrar constantes versionadas. | Migrações/API |
| PD-017 | Licença padrão de conteúdo e processo autoral | Recomendar licença aberta; revisão jurídica do fluxo. | Publicação |
| PD-018 | Cotas atuais/limiares internos e responsável operacional | Consultar docs oficiais na implantação, registrar data e alertar antes do limite. | Deploy |
| PD-019 | Metas de cobertura/matriz de navegadores | Risco primeiro; definir baseline após primeiras features. | Release |
| PD-020 | Implementação de alvo polimórfico de denúncias | `target_type/id` + função ou tabelas específicas após protótipo de RLS. | Sprint 2/9 |
