import { Clock3 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import type { CourseSummary } from '../types/catalog.types';

export function CourseCard({ course }: { course: CourseSummary }) {
  const { t } = useTranslation();
  return (
    <article className="flex h-full flex-col rounded-[var(--radius)] border bg-surface p-5 shadow-sm">
      <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
        {course.category && <span>{course.category.name}</span>}
        {course.level && <span>· {t(`catalog.levels.${course.level}`, course.level)}</span>}
      </div>
      <h2 className="mt-2 text-xl font-bold">
        <Link className="hover:underline" to={`/courses/${course.slug}`}>
          {course.title}
        </Link>
      </h2>
      <p className="mt-2 line-clamp-3 flex-1 text-muted-foreground">{course.description}</p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span>{course.creatorName ?? t('catalog.communityCreator')}</span>
        {course.estimatedMinutes && (
          <span className="inline-flex items-center gap-1">
            <Clock3 aria-hidden="true" size={15} />
            {t('catalog.minutes', { count: course.estimatedMinutes })}
          </span>
        )}
      </div>
    </article>
  );
}
