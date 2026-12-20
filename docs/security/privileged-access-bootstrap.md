# Bootstrap de acesso privilegiado

PD-011 permanece pendente. Este procedimento descreve o controle técnico provisório; não autoriza nenhuma pessoa ou instituição.

## Princípios

- não há `admin`, senha fixa, usuário seed ou grant automático;
- o responsável pela instalação identifica previamente uma conta real já criada pelo Supabase Auth;
- a primeira concessão é feita somente por operador do banco, em sessão privada e transacional;
- conceder uma capacidade por vez (`certification.review`, `moderation.review`, `permissions.manage` ou `audit.read`), com motivo e eventual expiração;
- confirmar o UUID por duas fontes e nunca aceitar `user_id` enviado por interface pública;
- registrar evento correspondente em `audit_logs`, revisar o resultado e encerrar a sessão;
- revogar diretamente no banco até existir função governada, revisada e testada.

## Procedimento controlado

1. documentar a autoridade do solicitante fora do repositório público;
2. conectar como proprietário autorizado ao banco correto, nunca pelo frontend;
3. iniciar transação e consultar `auth.users` apenas para confirmar o UUID, sem exportar e-mail;
4. inserir em `user_permissions` com `granted_by = null` exclusivamente para o bootstrap inicial, motivo explícito, escopo mínimo e expiração quando aplicável;
5. inserir `audit_logs` com ação, alvo e correlation ID, sem dados pessoais;
6. confirmar que `private.has_permission` retorna somente a capacidade concedida;
7. commit; em qualquer inconsistência, rollback;
8. testar separação certificação/moderação e guardar a evidência em canal restrito.

Não use `service_role` no navegador, não publique UUIDs/e-mails, não execute via seed e não conceda todas as permissões à mesma conta sem justificativa/governança. Uma API de gestão permanece bloqueada até a Sprint 9 e aprovação da PD-011.
