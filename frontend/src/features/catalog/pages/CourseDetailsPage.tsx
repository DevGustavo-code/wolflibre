import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '@/features/auth/providers/AuthContext';
import { isCatalogAvailable, useCourse, useEnrollment } from '../hooks/useCatalog';

export function CourseDetailsPage() {
  const { slug = '' } = useParams();
  const { t, i18n } = useTranslation();
  const auth = useAuth();
  const course = useCourse(slug, i18n.resolvedLanguage ?? 'pt-BR');
  const enrollment = useEnrollment(auth.user?.id);
  if (!isCatalogAvailable)
    return (
      <main className="mx-auto max-w-4xl p-6">
        <p role="status">{t('catalog.unavailable')}</p>
      </main>
    );
  if (course.isPending)
    return (
      <main className="p-6" role="status">
        {t('catalog.loading')}
      </main>
    );
  if (course.isError)
    return (
      <main className="p-6" role="alert">
        {t('catalog.error')}
      </main>
    );
  if (!course.data)
    return (
      <main className="p-6">
        <h1 className="text-2xl font-bold">{t('catalog.notFound')}</h1>
      </main>
    );
  const item = course.data;
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Link className="underline" to="/courses">
        {t('catalog.back')}
      </Link>
      <h1 className="mt-5 text-4xl font-bold">{item.title}</h1>
      <p className="mt-4 text-lg">{item.description}</p>
      <dl className="mt-6 grid gap-3 sm:grid-cols-3">
        <div>
          <dt className="font-semibold">{t('catalog.creator')}</dt>
          <dd>{item.creatorName ?? t('catalog.communityCreator')}</dd>
        </div>
        <div>
          <dt className="font-semibold">{t('catalog.workload')}</dt>
          <dd>
            {item.estimatedMinutes
              ? t('catalog.minutes', { count: item.estimatedMinutes })
              : t('catalog.notInformed')}
          </dd>
        </div>
        <div>
          <dt className="font-semibold">{t('catalog.level')}</dt>
          <dd>
            {item.level ? t(`catalog.levels.${item.level}`, item.level) : t('catalog.notInformed')}
          </dd>
        </div>
      </dl>
      {item.objectives.length > 0 && (
        <section className="mt-8">
          <h2 className="text-2xl font-bold">{t('catalog.objectives')}</h2>
          <ul className="mt-3 list-disc pl-6">
            {item.objectives.map((objective) => (
              <li key={objective}>{objective}</li>
            ))}
          </ul>
        </section>
      )}
      <section className="mt-8">
        <h2 className="text-2xl font-bold">{t('catalog.program')}</h2>
        {item.modules.length === 0 ? (
          <p className="mt-3">{t('catalog.noModules')}</p>
        ) : (
          <ol className="mt-4 space-y-4">
            {item.modules.map((module) => (
              <li className="rounded-md border p-4" key={module.id}>
                <h3 className="font-bold">{module.title}</h3>
                {module.description && <p>{module.description}</p>}
                <ul className="mt-2 list-disc pl-6">
                  {module.lessons.map((lesson) => (
                    <li key={lesson.id}>{lesson.title}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        )}
      </section>
      <div className="mt-8">
        {auth.status === 'authenticated' ? (
          <button
            className="rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground disabled:opacity-60"
            disabled={enrollment.isPending || enrollment.isSuccess}
            onClick={() => enrollment.mutate(item)}
          >
            {enrollment.isSuccess ? t('catalog.enrolled') : t('catalog.enroll')}
          </button>
        ) : (
          <Link
            className="inline-block rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground"
            to={`/login?returnTo=${encodeURIComponent(`/courses/${item.slug}`)}`}
          >
            {t('catalog.signInToEnroll')}
          </Link>
        )}
        {enrollment.isError && (
          <p className="mt-3 text-red-700" role="alert">
            {t('catalog.enrollmentError')}
          </p>
        )}
      </div>
    </main>
  );
}
