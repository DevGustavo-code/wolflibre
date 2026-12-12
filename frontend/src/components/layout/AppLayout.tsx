import { BookOpen, GraduationCap, LogIn, LogOut, Settings, UserRound } from 'lucide-react';
import type { PropsWithChildren } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, Outlet } from 'react-router-dom';
import { platformConfig } from '@/config/platform.config';
import { useAuth } from '@/features/auth/providers/AuthContext';

export function AppLayout({ children }: PropsWithChildren) {
  const { t } = useTranslation();
  const { status, signOut } = useAuth();
  const authenticated = status === 'authenticated';

  return (
    <div className="min-h-screen">
      <header className="border-b bg-surface">
        <nav
          className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3"
          aria-label="Principal"
        >
          <Link className="font-bold text-primary" to="/">
            {platformConfig.name}
          </Link>
          <div className="flex flex-wrap items-center justify-end gap-3 text-sm">
            <Link className="inline-flex items-center gap-1 hover:underline" to="/courses">
              <BookOpen aria-hidden="true" size={16} /> {t('navigation.courses')}
            </Link>
            {authenticated ? (
              <>
                <Link className="inline-flex items-center gap-1 hover:underline" to="/my-learning">
                  <GraduationCap aria-hidden="true" size={16} /> {t('navigation.myLearning')}
                </Link>
                <Link className="inline-flex items-center gap-1 hover:underline" to="/profile">
                  <UserRound aria-hidden="true" size={16} /> {t('navigation.profile')}
                </Link>
                <Link className="inline-flex items-center gap-1 hover:underline" to="/settings">
                  <Settings aria-hidden="true" size={16} /> {t('navigation.settings')}
                </Link>
                <button
                  className="inline-flex items-center gap-1 hover:underline"
                  type="button"
                  onClick={() => void signOut().catch(() => undefined)}
                >
                  <LogOut aria-hidden="true" size={16} /> {t('navigation.signOut')}
                </button>
              </>
            ) : (
              <Link className="inline-flex items-center gap-1 hover:underline" to="/login">
                <LogIn aria-hidden="true" size={16} /> {t('navigation.signIn')}
              </Link>
            )}
          </div>
        </nav>
      </header>
      {children ?? <Outlet />}
    </div>
  );
}
