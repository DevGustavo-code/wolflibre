import { lazy, Suspense, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

export const AuthCallbackPage = lazy(() =>
  import('@/features/auth/pages/AuthCallbackPage').then((module) => ({
    default: module.AuthCallbackPage,
  })),
);
export const ForgotPasswordPage = lazy(() =>
  import('@/features/auth/pages/ForgotPasswordPage').then((module) => ({
    default: module.ForgotPasswordPage,
  })),
);
export const LoginPage = lazy(() =>
  import('@/features/auth/pages/LoginPage').then((module) => ({ default: module.LoginPage })),
);
export const RegisterPage = lazy(() =>
  import('@/features/auth/pages/RegisterPage').then((module) => ({ default: module.RegisterPage })),
);
export const ResetPasswordPage = lazy(() =>
  import('@/features/auth/pages/ResetPasswordPage').then((module) => ({
    default: module.ResetPasswordPage,
  })),
);
export const VerifyEmailPage = lazy(() =>
  import('@/features/auth/pages/VerifyEmailPage').then((module) => ({
    default: module.VerifyEmailPage,
  })),
);
export const ProfilePage = lazy(() =>
  import('@/features/profile/pages/ProfilePage').then((module) => ({
    default: module.ProfilePage,
  })),
);
export const SettingsPage = lazy(() =>
  import('@/features/profile/pages/SettingsPage').then((module) => ({
    default: module.SettingsPage,
  })),
);
export const CatalogPage = lazy(() =>
  import('@/features/catalog/pages/CatalogPage').then((module) => ({
    default: module.CatalogPage,
  })),
);
export const CourseDetailsPage = lazy(() =>
  import('@/features/catalog/pages/CourseDetailsPage').then((module) => ({
    default: module.CourseDetailsPage,
  })),
);
export const MyLearningPage = lazy(() =>
  import('@/features/learning/pages/MyLearningPage').then((module) => ({
    default: module.MyLearningPage,
  })),
);

export function DeferredRoute({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  return (
    <Suspense
      fallback={
        <main className="p-6" role="status">
          {t('catalog.loading')}
        </main>
      }
    >
      {children}
    </Suspense>
  );
}
