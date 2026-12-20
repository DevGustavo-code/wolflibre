# Operação sustentável em infraestrutura gratuita

Não são registrados números de franquia porque variam e não foram consultados nesta Sprint. Antes do deploy, o operador deve verificar documentação oficial do Supabase, Cloudflare Pages, GitHub e YouTube e registrar data/links em decisão operacional.

## Estratégia

- vídeo sempre externo; materiais grandes preferencialmente externos; Storage recebe capas otimizadas e poucos documentos aprovados;
- catálogo, áreas pessoais, filas e logs usam paginação por cursor, limites máximos e índices medidos;
- imagens têm dimensões/tamanho/formatos limitados; variantes responsivas e cache imutável por hash;
- busca usa PostgreSQL antes de serviço adicional; medir GIN/FTS e volume;
- rate limit, idempotência, limite de upload/tentativas/denúncias e alertas de crescimento protegem abuso/custo;
- monitorar mensalmente usuários ativos, linhas por tabela, tamanho do banco/Storage, egress, invocações e erros, sem dados pessoais desnecessários;
- backup/exportação e restauração são testados; disponibilidade do recurso no plano gratuito é pendente, nunca presumida;
- definir limiares internos (porcentagem das cotas verificadas) para arquivar, otimizar ou migrar antes da interrupção;
- manter migrações PostgreSQL portáveis e inventário de objetos Storage para migração a outra instalação/provedor.

## Crescimento

Primeiro otimizar consultas/índices e remover artefatos órfãos conforme retenção; depois avaliar plano/provedor alternativo, sem introduzir monetização como requisito. Limites atuais, RPO/RTO e responsável pelo monitoramento são PD-014/PD-018.
