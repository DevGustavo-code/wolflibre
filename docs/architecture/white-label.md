# Arquitetura White Label

A identidade é centralizada em `platform.config.ts`, flags em `features.config.ts`, tokens em `theme.css` e arquivos em `public/branding`. Nome, slogan, organização, logotipo, favicon, cores, tema, idioma, links, contato, repositório e emissor futuro podem ser adaptados sem editar features.

O operador deve informar o repositório correspondente ao código efetivamente implantado e cumprir a AGPL-3.0. Cada instalação usa projeto Supabase, chaves e ambientes próprios. White Label significa personalização e independência, não múltiplas organizações no mesmo banco. Esquema de certificados e estratégia de troca de marca em runtime são decisões pendentes.
