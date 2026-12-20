import { useTranslation } from 'react-i18next';
import { CourseCard } from '@/features/catalog/components/CourseCard';
import { isCatalogAvailable, useOwnEnrollments } from '@/features/catalog/hooks/useCatalog';
import { useAuth } from '@/features/auth/providers/AuthContext';

export function MyLearningPage() {
  const { user } = useAuth();
  const { t, i18n } = useTranslation();
  const enrollments = useOwnEnrollments(user?.id, i18n.resolvedLanguage ?? 'pt-BR');
  if (!isCatalogAvailable)
    return (
      <main className="mx-auto max-w-5xl p-6">
        <p role="status">{t('catalog.unavailable')}</p>
      </main>
    );
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold">{t('learning.title')}</h1>
      {enrollments.isPending && (
        <p className="mt-6" role="status">
          {t('catalog.loading')}
        </p>
      )}
      {enrollments.isError && (
        <p className="mt-6 text-red-700" role="alert">
          {t('learning.error')}
        </p>
      )}
      {enrollments.data?.length === 0 && (
        <p className="mt-6 rounded-md bg-muted p-4">{t('learning.empty')}</p>
      )}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {enrollments.data?.map((enrollment) => (
          <CourseCard key={enrollment.id} course={enrollment.course} />
        ))}
      </div>
    </main>
  );
}
