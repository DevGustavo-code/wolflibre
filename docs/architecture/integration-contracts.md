# Contratos de integração

## Supabase Auth

- **Entrada:** OAuth Google, redirect interno validado e versão de termos.
- **Saída:** JWT Supabase; `sub` é a única identidade usada por RLS.
- **Falhas:** cancelamento, state/callback inválido, conta desabilitada, indisponibilidade; nunca enumerar contas.
- **Confiança:** token validado pelo Supabase; metadata do provedor não concede permissão de negócio.

## PostgreSQL/PostgREST

- chamadas do navegador usam chave publicável + JWT e projeções explícitas;
- paginação por cursor (`created_at`, `id` ou chave estável); `limit` possui teto;
- funções `security definer`, quando inevitáveis, fixam `search_path`, validam ator/escopo e têm `execute` revogado do público por padrão;
- respostas corretas, logs e dados privados não são expostos por views/tabelas públicas.

## Edge Functions/RPC confiável

Contratos previstos: `submit-assessment`, `issue-certificate`, `review-certification`, `moderate-report` e `manage-permission`. Todas recebem esquema versionado/Zod equivalente, correlation ID e idempotency key quando aplicável; autenticam JWT, autorizam novamente, limitam taxa, executam transação e retornam erros sem detalhes internos.

## YouTube

- aceitar somente URLs reconhecidas (`youtube.com/watch`, `youtu.be`, formato incorporável aprovado);
- armazenar provider=`youtube` e ID validado, nunca HTML;
- construir URL de embed internamente, com origem/CSP e modo de privacidade quando suportado;
- indisponibilidade, vídeo privado/removido ou embed desativado viram estado recuperável. Não depender da API do YouTube no MVP; verificação automática é proposta futura.

## Storage e links externos

Capas usam bucket público dedicado com tipos/tamanho/dimensões definidos e nomes aleatórios; uploads futuros privados usam signed URLs curtas. Materiais externos aceitam HTTPS e são abertos com `noopener noreferrer`. Nenhum proxy arbitrário de URL será criado.

## Portabilidade

Contratos não codificam marca/instituição. URLs, emissor, termos, privacidade e repositório vêm da configuração da instalação. Outros provedores de vídeo implementarão uma interface `VideoProvider` (`parse`, `canonicalize`, `embedUrl`) após ADR, sem alterar registros existentes.
