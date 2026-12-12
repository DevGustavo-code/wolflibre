import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CourseCard } from '../components/CourseCard';
import { isCatalogAvailable, useCatalog, useCategories } from '../hooks/useCatalog';
import type { CatalogFilters } from '../types/catalog.types';

const initialFilters: CatalogFilters = {
  search: '',
  categoryId: '',
  level: '',
  certification: 'all',
};

export function CatalogPage() {
  const { t, i18n } = useTranslation();
  const [filters, setFilters] = useState(initialFilters);
  const categories = useCategories(i18n.resolvedLanguage ?? 'pt-BR');
  const catalog = useCatalog(filters, i18n.resolvedLanguage ?? 'pt-BR');
  const items = catalog.data?.pages.flatMap((page) => page.items) ?? [];

  if (!isCatalogAvailable)
    return (
      <main className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="text-3xl font-bold">{t('catalog.title')}</h1>
        <p className="mt-4 rounded-md bg-muted p-4" role="status">
          {t('catalog.unavailable')}
        </p>
      </main>
    );
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold">{t('catalog.title')}</h1>
      <form
        className="mt-6 grid gap-4 rounded-md border bg-surface p-4 sm:grid-cols-2 lg:grid-cols-4"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="sm:col-span-2">
          <span className="block text-sm font-medium">{t('catalog.search')}</span>
          <input
            className="mt-1 w-full rounded-md border bg-background px-3 py-2"
            type="search"
            value={filters.search}
            onChange={(event) =>
              setFilters((current) => ({ ...current, search: event.target.value }))
            }
          />
        </label>
        <label>
          <span className="block text-sm font-medium">{t('catalog.category')}</span>
          <select
            className="mt-1 w-full rounded-md border bg-background px-3 py-2"
            value={filters.categoryId}
            onChange={(event) =>
              setFilters((current) => ({ ...current, categoryId: event.target.value }))
            }
          >
            <option value="">{t('catalog.all')}</option>
            {categories.data?.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="block text-sm font-medium">{t('catalog.level')}</span>
          <select
            className="mt-1 w-full rounded-md border bg-background px-3 py-2"
            value={filters.level}
            onChange={(event) =>
              setFilters((current) => ({ ...current, level: event.target.value }))
            }
          >
            <option value="">{t('catalog.all')}</option>
            <option value="beginner">{t('catalog.levels.beginner')}</option>
            <option value="intermediate">{t('catalog.levels.intermediate')}</option>
            <option value="advanced">{t('catalog.levels.advanced')}</option>
          </select>
        </label>
        <label>
          <span className="block text-sm font-medium">{t('catalog.certification')}</span>
          <select
            className="mt-1 w-full rounded-md border bg-background px-3 py-2"
            value={filters.certification}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                certification: event.target.value as CatalogFilters['certification'],
              }))
            }
          >
            <option value="all">{t('catalog.all')}</option>
            <option value="community">{t('catalog.community')}</option>
            <option value="authorized" disabled>
              {t('catalog.authorizedPending')}
            </option>
          </select>
        </label>
        <button
          className="self-end rounded-md border px-3 py-2"
          type="button"
          onClick={() => setFilters(initialFilters)}
        >
          {t('catalog.clear')}
        </button>
      </form>
      {catalog.isPending && (
        <p className="mt-8" role="status">
          {t('catalog.loading')}
        </p>
      )}
      {catalog.isError && (
        <p className="mt-8 text-red-700" role="alert">
          {t('catalog.error')}
        </p>
      )}
      {!catalog.isPending && !catalog.isError && items.length === 0 && (
        <p className="mt-8 rounded-md bg-muted p-4" role="status">
          {t('catalog.empty')}
        </p>
      )}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
      {catalog.hasNextPage && (
        <button
          className="mx-auto mt-8 block rounded-md border px-4 py-2 disabled:opacity-60"
          disabled={catalog.isFetchingNextPage}
          onClick={() => void catalog.fetchNextPage()}
        >
          {catalog.isFetchingNextPage ? t('catalog.loading') : t('catalog.loadMore')}
        </button>
      )}
    </main>
  );
}
