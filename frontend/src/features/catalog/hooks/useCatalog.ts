import {
  type InfiniteData,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { featuresConfig } from '@/config/features.config';
import { supabase } from '@/integrations/supabase/client';
import {
  enrollInCourse,
  getPublishedCourse,
  listCategories,
  listOwnEnrollments,
  listPublishedCourses,
} from '../services/catalog.service';
import type { CatalogFilters, CourseDetails } from '../types/catalog.types';
import type { CatalogCursor, CatalogPage } from '../types/catalog.types';

const available = Boolean(supabase) && featuresConfig.courseCatalog;

export function useCategories(locale: string) {
  return useQuery({
    queryKey: ['catalog', 'categories', locale],
    queryFn: () => listCategories(supabase!, locale),
    enabled: available,
  });
}

export function useCatalog(filters: CatalogFilters, locale: string) {
  return useInfiniteQuery<
    CatalogPage,
    Error,
    InfiniteData<CatalogPage>,
    readonly ['catalog', 'courses', CatalogFilters, string],
    CatalogCursor | null
  >({
    queryKey: ['catalog', 'courses', filters, locale] as const,
    queryFn: ({ pageParam }) => listPublishedCourses(supabase!, filters, pageParam, locale),
    initialPageParam: null as CatalogCursor | null,
    getNextPageParam: (page) => page.nextCursor,
    enabled: available,
  });
}

export function useCourse(slug: string, locale: string) {
  return useQuery({
    queryKey: ['catalog', 'course', slug, locale],
    queryFn: () => getPublishedCourse(supabase!, slug, locale),
    enabled: available && Boolean(slug),
  });
}

export function useEnrollment(userId: string | undefined) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (course: CourseDetails) => {
      if (!supabase || !userId) throw new Error('authentication required');
      return enrollInCourse(supabase, userId, course);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['learning', userId] }),
  });
}

export function useOwnEnrollments(userId: string | undefined, locale: string) {
  return useQuery({
    queryKey: ['learning', userId, locale],
    queryFn: () => listOwnEnrollments(supabase!, userId!, locale),
    enabled: available && Boolean(userId),
  });
}

export const isCatalogAvailable = available;
