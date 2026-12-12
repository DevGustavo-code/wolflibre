# Jornadas e fluxos de usuário

## Primeiro acesso, descoberta e inscrição

```mermaid
flowchart TD
  A[Início público] --> B[Catálogo: busca e filtros]
  B --> C[Detalhe do curso]
  C --> D{Inscrito?}
  D -- Não autenticado --> E[Google OAuth e termos]
  E --> F[Perfil mínimo]
  D -- Autenticado --> G[Confirmar inscrição gratuita]
  F --> G
  G --> H[Primeira aula]
  D -- Sim --> I[Continuar última aula]
```

Em conexão lenta, filtros mantêm estado e usam skeleton; em telas pequenas, ações permanecem alcançáveis por teclado/toque e mensagens não dependem apenas de cor.

## Aprendizagem e avaliação

```mermaid
flowchart LR
  A[Curso inscrito] --> B[Última aula]
  B --> C[Vídeo/material]
  C --> D[Confirmação manual]
  D --> E{Mais aulas?}
  E -- Sim --> B
  E -- Não --> F{Avaliação obrigatória?}
  F -- Sim --> G[Tentativa sem gabarito]
  G --> H[Correção no servidor]
  H -->|Aprovado| I[Conclusão]
  H -->|Não aprovado e há tentativa| G
  F -- Não --> I
```

Reprodução não comprova aprendizagem. A recomendação é confirmação manual, complementada no futuro por sinal de reprodução apenas como ajuda de UX.

## Criação, publicação e certificação

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Published: checklist + proprietário
  Published --> Unpublished: retirar
  Unpublished --> Published: revalidar
  Draft --> Archived
  Unpublished --> Archived
  Published --> Archived: confirmar impacto
  state certification <<choice>>
  Published --> certification: solicitar snapshot
  certification --> Published: aprovado ou recusado em dimensão separada
```

```mermaid
sequenceDiagram
  actor C as Criador
  participant S as Estúdio
  participant R as Responsável certificação
  C->>S: Envia revisão publicada
  S->>S: Congela referência e registra Pending
  R->>S: Analisa dados mínimos
  R->>S: Aprova/recusa com justificativa
  S-->>C: Notifica decisão
```

## Emissão e validação

```mermaid
sequenceDiagram
  actor A as Aluno
  participant F as Função confiável
  participant D as PostgreSQL
  actor V as Visitante
  A->>F: Solicita emissão
  F->>D: Verifica conclusão + autorização
  F->>D: Grava snapshot/código/auditoria
  F-->>A: PDF
  V->>F: Consulta código
  F-->>V: Dados mínimos + validade
```

## Denúncia, moderação e contestação

```mermaid
flowchart TD
  A[Usuário denuncia] --> B[Validação e anti-spam]
  B --> C[Fila restrita]
  C --> D[Moderador escopado analisa]
  D --> E{Decisão}
  E -->|Improcedente| F[Fechar sem sanção]
  E -->|Risco| G[Ocultar/suspender proporcionalmente]
  E -->|Encaminhar| H[Segurança/direitos]
  G --> I[Notificar quando seguro]
  I --> J[Contestação]
  J --> K[Revisão independente quando possível]
```

Todas as jornadas exigem linguagem simples, foco visível, labels, feedback não exclusivamente visual, alvos de toque adequados e preservação segura de dados de formulário.
