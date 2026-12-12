import type { SupabaseClient } from '@supabase/supabase-js';
import { z } from 'zod';
import type {
  CatalogCursor,
  CatalogFilters,
  CatalogPage,
  CourseCategory,
  CourseDetails,
  CourseSummary,
  EnrollmentSummary,
} from '../types/catalog.types';

const PAGE_SIZE = 12;
const revisionSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  description: z.string(),
  level: z.string().nullable(),
  estimated_minutes: z.number().int().nullable(),
  objectives: z.array(z.string()).default([]),
  prerequisites: z.array(z.string()).default([]),
});
const categorySchema = z.object({
  id: z.string().uuid(),
  slug: z.string(),
  name_i18n: z.record(z.string(), z.string()),
});
const courseRowSchema = z.object({
  id: z.string().uuid(),
  owner_id: z.string().uuid(),
  slug: z.string(),
  published_at: z.string(),
  current_revision: revisionSchema,
  category: categorySchema.nullable(),
});

function localizedCategory(
  row: z.infer<typeof categorySchema> | null,
  locale: string,
): CourseCategory | null {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    name: row.name_i18n[locale] ?? row.name_i18n['pt-BR'] ?? row.slug,
  };
}

async function publicCreatorNames(client: SupabaseClient, ownerIds: string[]) {
  if (!ownerIds.length) return new Map<string, string>();
  const { data, error } = await client
    .from('profiles')
    .select('user_id,display_name')
    .in('user_id', [...new Set(ownerIds)])
    .eq('is_public', true);
  if (error) throw error;
  return new Map<string, string>(
    (data ?? [])
      .map((row): [string, string] => [String(row.user_id), String(row.display_name ?? '')])
      .filter(([, name]) => name),
  );
}

function toSummary(
  row: z.infer<typeof courseRowSchema>,
  names: Map<string, string>,
  locale: string,
): CourseSummary {
  return {
    id: row.id,
    slug: row.slug,
    revisionId: row.current_revision.id,
    title: row.current_revision.title,
    description: row.current_revision.description,
    level: row.current_revision.level,
    estimatedMinutes: row.current_revision.estimated_minutes,
    category: localizedCategory(row.category, locale),
    creatorName: names.get(row.owner_id) ?? null,
    publishedAt: row.published_at,
    hasAuthorizedCertification: false,
  };
}

export async function listCategories(
  client: SupabaseClient,
  locale: string,
): Promise<CourseCategory[]> {
  const { data, error } = await client
    .from('categories')
    .select('id,slug,name_i18n')
    .eq('is_active', true)
    .order('position')
    .order('id');
  if (error) throw error;
  return z
    .array(categorySchema)
    .parse(data ?? [])
    .map((row) => localizedCategory(row, locale)!)
    .filter(Boolean);
}

export async function listPublishedCourses(
  client: SupabaseClient,
  filters: CatalogFilters,
  cursor: CatalogCursor | null,
  locale: string,
): Promise<CatalogPage> {
  if (filters.certification === 'authorized') return { items: [], nextCursor: null };
  let query = client
    .from('courses')
    .select(
      'id,owner_id,slug,published_at,current_revision:course_revisions!courses_current_revision_fk!inner(id,title,description,level,estimated_minutes,objectives,prerequisites),category:categories(id,slug,name_i18n)',
    )
    .eq('status', 'published')
    .eq('moderation_status', 'visible')
    .order('published_at', { ascending: false })
    .order('id', { ascending: true })
    .limit(PAGE_SIZE + 1);
  if (filters.search.trim()) {
    const term = filters.search.trim().replace(/[%_,()]/g, '');
    query = query.or(`title.ilike.%${term}%,description.ilike.%${term}%`, {
      referencedTable: 'course_revisions',
    });
  }
  if (filters.categoryId) query = query.eq('category_id', filters.categoryId);
  if (filters.level) query = query.eq('course_revisions.level', filters.level);
  if (cursor)
    query = query.or(
      `published_at.lt.${cursor.publishedAt},and(published_at.eq.${cursor.publishedAt},id.gt.${cursor.id})`,
    );
  const { data, error } = await query;
  if (error) throw error;
  const rows = z.array(courseRowSchema).parse(data ?? []);
  const pageRows = rows.slice(0, PAGE_SIZE);
  const names = await publicCreatorNames(
    client,
    pageRows.map((row) => row.owner_id),
  );
  const last = pageRows.at(-1);
  return {
    items: pageRows.map((row) => toSummary(row, names, locale)),
    nextCursor:
      rows.length > PAGE_SIZE && last ? { publishedAt: last.published_at, id: last.id } : null,
  };
}

export async function getPublishedCourse(
  client: SupabaseClient,
  slug: string,
  locale: string,
): Promise<CourseDetails | null> {
  const { data, error } = await client
    .from('courses')
    .select(
      'id,owner_id,slug,published_at,current_revision:course_revisions!courses_current_revision_fk!inner(id,title,description,level,estimated_minutes,objectives,prerequisites),category:categories(id,slug,name_i18n)',
    )
    .eq('slug', slug)
    .eq('status', 'published')
    .eq('moderation_status', 'visible')
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  const row = courseRowSchema.parse(data);
  const [{ data: modules, error: moduleError }, names] = await Promise.all([
    client
      .from('course_modules')
      .select('id,title,description,position,lessons(id,title,position,estimated_minutes)')
      .eq('course_revision_id', row.current_revision.id)
      .order('position')
      .order('position', { referencedTable: 'lessons' }),
    publicCreatorNames(client, [row.owner_id]),
  ]);
  if (moduleError) throw moduleError;
  const moduleRows = z
    .array(
      z.object({
        id: z.string().uuid(),
        title: z.string(),
        description: z.string().nullable(),
        position: z.number().int(),
        lessons: z.array(
          z.object({
            id: z.string().uuid(),
            title: z.string(),
            position: z.number().int(),
            estimated_minutes: z.number().int().nullable(),
          }),
        ),
      }),
    )
    .parse(modules ?? []);
  return {
    ...toSummary(row, names, locale),
    objectives: row.current_revision.objectives,
    prerequisites: row.current_revision.prerequisites,
    modules: moduleRows.map((module) => ({
      ...module,
      lessons: module.lessons.map((lesson) => ({
        id: lesson.id,
        title: lesson.title,
        position: lesson.position,
        estimatedMinutes: lesson.estimated_minutes,
      })),
    })),
  };
}

export async function enrollInCourse(
  client: SupabaseClient,
  userId: string,
  course: CourseDetails,
): Promise<string> {
  const existing = await client
    .from('enrollments')
    .select('id')
    .eq('user_id', userId)
    .eq('course_id', course.id)
    .maybeSingle();
  if (existing.error) throw existing.error;
  if (existing.data) return String(existing.data.id);
  const inserted = await client
    .from('enrollments')
    .insert({ user_id: userId, course_id: course.id, course_revision_id: course.revisionId })
    .select('id')
    .single();
  if (!inserted.error) return String(inserted.data.id);
  if (inserted.error.code === '23505') {
    const raced = await client
      .from('enrollments')
      .select('id')
      .eq('user_id', userId)
      .eq('course_id', course.id)
      .single();
    if (!raced.error) return String(raced.data.id);
  }
  throw inserted.error;
}

export async function listOwnEnrollments(
  client: SupabaseClient,
  userId: string,
  locale: string,
): Promise<EnrollmentSummary[]> {
  const { data, error } = await client
    .from('enrollments')
    .select(
      'id,status,enrolled_at,course:courses!inner(id,owner_id,slug,published_at,current_revision:course_revisions!courses_current_revision_fk!inner(id,title,description,level,estimated_minutes,objectives,prerequisites),category:categories(id,slug,name_i18n))',
    )
    .eq('user_id', userId)
    .order('enrolled_at', { ascending: false });
  if (error) throw error;
  const rows = z
    .array(
      z.object({
        id: z.string().uuid(),
        status: z.string(),
        enrolled_at: z.string(),
        course: courseRowSchema,
      }),
    )
    .parse(data ?? []);
  const names = await publicCreatorNames(
    client,
    rows.map((row) => row.course.owner_id),
  );
  return rows.map((row) => ({
    id: row.id,
    status: row.status,
    enrolledAt: row.enrolled_at,
    course: toSummary(row.course, names, locale),
  }));
}
