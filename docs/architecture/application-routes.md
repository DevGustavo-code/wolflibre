# Rotas da aplicação

Componentes são nomes propostos; nenhuma página está implementada nesta Sprint.

| Rota | Finalidade / componente | Acesso e dependências | Loading / vazio / erro / sem autorização |
|---|---|---|---|
| `/` | apresentação e destaques / `HomePage` | público, catálogo | skeleton; convite; retry; n/a |
| `/courses` | busca/filtros / `CourseCatalogPage` | público, query paginada | cards skeleton; sem resultados; retry; n/a |
| `/courses/:slug` | detalhe / `CourseDetailsPage` | público se Published; preview separado | skeleton; não encontrado; indisponível; 404 sem vazamento |
| `/login` | OAuth/termos / `LoginPage` | público; Auth/termos | progresso; provedor ausente; erro neutro; autenticado volta ao destino |
| `/learn/:courseId` | visão do curso / `LearningOverviewPage` | inscrição própria | skeleton; sem módulos; retry; login/inscrição |
| `/learn/:courseId/:lessonId` | aula / `LessonPage` | inscrição própria e acesso vigente | skeleton; material vazio; vídeo indisponível; 403/404 neutro |
| `/profile` | perfil próprio / `ProfilePage` | autenticado | skeleton; campos vazios; conflito; login |
| `/users/:username` | perfil público / `PublicProfilePage` | público conforme privacidade | skeleton; sem cursos; 404; 404 neutro |
| `/my-learning` | cursos pessoais / `MyLearningPage` | autenticado | skeleton; convite ao catálogo; retry; login |
| `/studio` | resumo de autoria / `StudioHomePage` | autenticado/termos | skeleton; onboarding; retry; login/termos |
| `/studio/courses` | cursos próprios / `StudioCoursesPage` | autenticado | skeleton; criar primeiro; retry; login |
| `/studio/courses/new` | criação / `CourseCreatePage` | autenticado/termos | carregando categorias; formulário; erro preserva draft; login |
| `/studio/courses/:courseId/edit` | editor/preview / `CourseEditorPage` | proprietário | skeleton; estrutura vazia; conflito; 404 sem ownership leak |
| `/certificates` | certificados próprios / `CertificatesPage` | autenticado | skeleton; vazio; retry; login |
| `/certificates/verify/:code` | validação mínima / `CertificateVerificationPage` | público por código | progresso; código inválido; indisponível; n/a |
| `/certification` | fila/decisões / `CertificationWorkspacePage` | permissão C | skeleton; fila vazia; retry; 404/403 registrado |
| `/moderation` | denúncias/ações / `ModerationWorkspacePage` | permissão M | skeleton; fila vazia; retry; 404/403 registrado |
| `/settings` | conta, privacidade, aparência / `SettingsPage` | autenticado | skeleton; defaults; erro; login |
| `/terms` | termos versionados / `TermsPage` | público | skeleton; indisponível bloqueia aceite; retry; n/a |
| `/privacy` | privacidade/retenção / `PrivacyPage` | público | skeleton; indisponível; retry; n/a |

Guards melhoram UX, mas dados continuam protegidos por RLS. O retorno pós-login aceita somente caminhos internos conhecidos, evitando open redirect. Rotas restritas podem responder 404 em vez de 403 quando a existência do recurso for sensível.
