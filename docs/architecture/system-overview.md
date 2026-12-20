# Visão geral do sistema

O navegador entrega uma SPA estática pelo Cloudflare Pages. O frontend acessará APIs do Supabase com chave publicável; PostgreSQL e RLS constituirão a fronteira principal de autorização. Operações privilegiadas deverão ocorrer em Edge Functions autenticadas. Vídeos serão incorporados do YouTube, evitando armazenamento e tráfego próprios.

O frontend segue módulos por feature, apoiados por componentes comuns, configuração, integrações e providers. Uma feature não deve importar detalhes internos de outra; contratos compartilhados ficam em `types`, `lib` ou camadas públicas justificadas. Cada instalação possui deploy, banco, credenciais e marca próprios. Não há multitenancy nesta arquitetura.

O domínio separa três dimensões: estado editorial do curso, situação de moderação e autorização de certificação. Propriedade permite editar apenas recursos próprios; permissões pequenas e independentes tratam certificação/moderação. Avaliações, decisões críticas e certificados atravessam funções confiáveis, enquanto RLS protege cada consulta. Revisões e snapshots preservam histórico sem transformar toda a aplicação em event sourcing.
