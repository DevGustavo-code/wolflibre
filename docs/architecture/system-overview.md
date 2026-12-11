# Visão geral do sistema

O navegador entrega uma SPA estática pelo Cloudflare Pages. O frontend acessará APIs do Supabase com chave publicável; PostgreSQL e RLS constituirão a fronteira principal de autorização. Operações privilegiadas deverão ocorrer em Edge Functions autenticadas. Vídeos serão incorporados do YouTube, evitando armazenamento e tráfego próprios.

O frontend segue módulos por feature, apoiados por componentes comuns, configuração, integrações e providers. Uma feature não deve importar detalhes internos de outra; contratos compartilhados ficam em `types`, `lib` ou camadas públicas justificadas. Cada instalação possui deploy, banco, credenciais e marca próprios. Não há multitenancy nesta arquitetura.
