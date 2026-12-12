import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/features/auth/components/ProtectedRoute';
import { HomePage } from '@/pages/HomePage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { TermsPage } from '@/pages/TermsPage';
import {
  AuthCallbackPage,
  CatalogPage,
  CourseDetailsPage,
  DeferredRoute,
  ForgotPasswordPage,
  LoginPage,
  MyLearningPage,
  ProfilePage,
  RegisterPage,
  ResetPasswordPage,
  SettingsPage,
  VerifyEmailPage,
} from './route-elements';

const deferred = (element: React.ReactNode) => <DeferredRoute>{element}</DeferredRoute>;

export const appRoutes: RouteObject[] = [
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/courses', element: deferred(<CatalogPage />) },
      { path: '/courses/:slug', element: deferred(<CourseDetailsPage />) },
      { path: '/login', element: deferred(<LoginPage />) },
      { path: '/register', element: deferred(<RegisterPage />) },
      { path: '/forgot-password', element: deferred(<ForgotPasswordPage />) },
      { path: '/reset-password', element: deferred(<ResetPasswordPage />) },
      { path: '/verify-email', element: deferred(<VerifyEmailPage />) },
      { path: '/auth/callback', element: deferred(<AuthCallbackPage />) },
      { path: '/terms', element: <TermsPage /> },
      { path: '/privacy', element: <PrivacyPage /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: '/profile', element: deferred(<ProfilePage />) },
          { path: '/settings', element: deferred(<SettingsPage />) },
          { path: '/my-learning', element: deferred(<MyLearningPage />) },
        ],
      },
    ],
  },
];

export const router = createBrowserRouter(appRoutes);
