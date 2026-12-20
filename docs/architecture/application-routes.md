# Rotas da aplicação

As rotas de identidade abaixo foram implementadas na Sprint 3; as demais continuam propostas.

| Rota | Finalidade / componente | Acesso e dependências | Loading / vazio / erro / sem autorização |
|---|---|---|---|
| `/` | apresentação e destaques / `HomePage` | público, catálogo | skeleton; convite; retry; n/a |
| `/courses` | busca/filtros / `CatalogPage` **implementada e bloqueada por feature flag** | público, Supabase validado, keyset | loading; sem resultados; retry; indisponível sem DB validado |
| `/courses/:slug` | detalhe / `CourseDetailsPage` **implementada e bloqueada por feature flag** | público se Published+visible | loading; não encontrado; erro; 404 sem vazamento |
| `/login` | OAuth/termos / `LoginPage` **implementada** | público; Auth opt-in/termos pendentes | progresso; configuração ausente; erro neutro; autenticado volta a destino interno validado |
| `/register` | cadastro por e-mail / `RegisterPage` **implementada** | público; Auth/SMTP/documentos oficiais | envio; bloqueio seguro; resposta neutra; sem configuração não cadastra |
| `/forgot-password` | solicitar recuperação / `ForgotPasswordPage` **implementada** | público; Auth/SMTP | envio; n/a; resposta neutra; não enumera conta |
| `/reset-password` | nova senha / `ResetPasswordPage` **implementada** | código ou sessão recovery | validação; n/a; expirado/inválido; sem recovery não exibe formulário |
| `/verify-email` | confirmar/reenviar / `VerifyEmailPage` **implementada** | público; Auth/SMTP | validação/envio; n/a; resposta neutra; código inválido não cria sessão |
| `/auth/callback` | troca de código PKCE / `AuthCallbackPage` **implementada** | público; callback exata | progresso; n/a; cancelamento/código inválido; nunca aceita destino externo |
| `/learn/:courseId` | visão do curso / `LearningOverviewPage` | inscrição própria | skeleton; sem módulos; retry; login/inscrição |
| `/learn/:courseId/:lessonId` | aula / `LessonPage` | inscrição própria e acesso vigente | skeleton; material vazio; vídeo indisponível; 403/404 neutro |
| `/profile` | perfil próprio / `ProfilePage` **implementada** | autenticado | loading; campos vazios; erro neutro; login/indisponível |
| `/users/:username` | perfil público / `PublicProfilePage` | público conforme privacidade | skeleton; sem cursos; 404; 404 neutro |
| `/my-learning` | cursos pessoais / `MyLearningPage` **implementada e bloqueada por feature flag** | autenticado/RLS próprio | loading; convite ao catálogo; retry; login |
| `/studio` | resumo de autoria / `StudioHomePage` | autenticado/termos | skeleton; onboarding; retry; login/termos |
| `/studio/courses` | cursos próprios / `StudioCoursesPage` | autenticado | skeleton; criar primeiro; retry; login |
| `/studio/courses/new` | criação / `CourseCreatePage` | autenticado/termos | carregando categorias; formulário; erro preserva draft; login |
| `/studio/courses/:courseId/edit` | editor/preview / `CourseEditorPage` | proprietário | skeleton; estrutura vazia; conflito; 404 sem ownership leak |
| `/certificates` | certificados próprios / `CertificatesPage` | autenticado | skeleton; vazio; retry; login |
| `/certificates/verify/:code` | validação mínima / `CertificateVerificationPage` | público por código | progresso; código inválido; indisponível; n/a |
| `/certification` | fila/decisões / `CertificationWorkspacePage` | permissão C | skeleton; fila vazia; retry; 404/403 registrado |
| `/moderation` | denúncias/ações / `ModerationWorkspacePage` | permissão M | skeleton; fila vazia; retry; 404/403 registrado |
| `/settings` | idioma/aparência / `SettingsPage` **implementada parcialmente** | autenticado | loading; defaults; falha preserva aparência local; login |
| `/terms` | documento configurável / `TermsPage` **implementada** | público | n/a; aviso provisório; URL/versionamento ausentes bloqueiam aceite; n/a |
| `/privacy` | documento configurável / `PrivacyPage` **implementada** | público | n/a; aviso provisório; URL/versionamento ausentes; n/a |

Guards melhoram UX, mas dados continuam protegidos por RLS. O retorno pós-login aceita somente caminhos internos conhecidos, evitando open redirect. Rotas restritas podem responder 404 em vez de 403 quando a existência do recurso for sensível.
