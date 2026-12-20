# Arquitetura White Label

A identidade é centralizada em `platform.config.ts`, flags em `features.config.ts`, tokens em `theme.css` e arquivos em `public/branding`. Nome, slogan, organização, logotipo, favicon, cores, tema, idioma, links, contato, repositório e emissor futuro podem ser adaptados sem editar features.

O operador deve informar o repositório correspondente ao código efetivamente implantado e cumprir a AGPL-3.0. Cada instalação usa projeto Supabase, chaves e ambientes próprios. White Label significa personalização e independência, não múltiplas organizações no mesmo banco. Esquema de certificados e estratégia de troca de marca em runtime são decisões pendentes.

## Superfícies de personalização

`platform.config.ts` deve evoluir para incluir nome, slogan, organização, contatos, URLs de termos/privacidade e repositório correspondente; `theme.css` concentra paleta/temas; `public/branding` contém logo/favicon; i18n define idioma/fallback; `features.config.ts` controla módulos opcionais sem contornar autorização. Templates futuros de certificado pertencem à configuração do emissor autorizado, nunca hardcoded como WolfLibre ou instituição específica.

Personalização ocorre por arquivos e novo build nesta fase; não haverá painel visual. Configuração deve ser validada na inicialização e possuir exemplos sem credenciais. Regras de curso, RLS e banco usam conceitos genéricos (`platform`, `issuer`, `owner`) e não nomes dos criadores. Cada instalação mantém banco, Auth, Storage, domínio, termos e políticas próprios.

Na identidade, URLs/versões de termos e privacidade são centralizadas em `platform.config.ts`; Google permanece opt-in por `VITE_GOOGLE_AUTH_ENABLED`. Cada instalação usa consent screen, redirects e credenciais OAuth próprios. Client Secret nunca pertence ao frontend ou à configuração White Label versionada.
