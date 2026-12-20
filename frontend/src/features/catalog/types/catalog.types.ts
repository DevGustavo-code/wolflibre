export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';

export interface CourseCategory {
  id: string;
  slug: string;
  name: string;
}

export interface CourseSummary {
  id: string;
  slug: string;
  revisionId: string;
  title: string;
  description: string;
  level: string | null;
  estimatedMinutes: number | null;
  category: CourseCategory | null;
  creatorName: string | null;
  publishedAt: string;
  hasAuthorizedCertification: false;
}

export interface CourseLesson {
  id: string;
  title: string;
  position: number;
  estimatedMinutes: number | null;
}

export interface CourseModule {
  id: string;
  title: string;
  description: string | null;
  position: number;
  lessons: CourseLesson[];
}

export interface CourseDetails extends CourseSummary {
  objectives: string[];
  prerequisites: string[];
  modules: CourseModule[];
}

export interface CatalogFilters {
  search: string;
  categoryId: string;
  level: string;
  certification: 'all' | 'community' | 'authorized';
}

export interface CatalogCursor {
  publishedAt: string;
  id: string;
}

export interface CatalogPage {
  items: CourseSummary[];
  nextCursor: CatalogCursor | null;
}

export interface EnrollmentSummary {
  id: string;
  status: string;
  enrolledAt: string;
  course: CourseSummary;
}
