import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CourseCard } from '@/features/catalog/components/CourseCard';
import { enrollInCourse } from '@/features/catalog/services/catalog.service';
import type { CourseDetails } from '@/features/catalog/types/catalog.types';
import type { SupabaseClient } from '@supabase/supabase-js';

const course: CourseDetails = {
  id: '00000000-0000-4000-8000-000000000001',
  slug: 'course',
  revisionId: '00000000-0000-4000-8000-000000000002',
  title: 'Accessible course',
  description: 'Public description',
  level: 'beginner',
  estimatedMinutes: 60,
  category: null,
  creatorName: null,
  publishedAt: '2026-01-01T00:00:00Z',
  hasAuthorizedCertification: false,
  objectives: [],
  prerequisites: [],
  modules: [],
};

describe('course catalog', () => {
  it('renders a reusable accessible card without restricted data', () => {
    render(
      <MemoryRouter>
        <CourseCard course={course} />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: course.title })).toHaveAttribute(
      'href',
      '/courses/course',
    );
    expect(screen.getByText(course.description)).toBeInTheDocument();
  });

  it('reuses the existing enrollment after a duplicate race', async () => {
    const first = {
      select: () => ({
        eq: () => ({
          eq: () => ({ maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }) }),
        }),
      }),
    };
    const insert = {
      insert: () => ({
        select: () => ({
          single: vi.fn().mockResolvedValue({ data: null, error: { code: '23505' } }),
        }),
      }),
    };
    const raced = {
      select: () => ({
        eq: () => ({
          eq: () => ({
            single: vi.fn().mockResolvedValue({ data: { id: 'enrollment-id' }, error: null }),
          }),
        }),
      }),
    };
    const client = {
      from: vi
        .fn()
        .mockReturnValueOnce(first)
        .mockReturnValueOnce(insert)
        .mockReturnValueOnce(raced),
    } as unknown as SupabaseClient;
    await expect(
      enrollInCourse(client, '00000000-0000-4000-8000-000000000003', course),
    ).resolves.toBe('enrollment-id');
  });
});
