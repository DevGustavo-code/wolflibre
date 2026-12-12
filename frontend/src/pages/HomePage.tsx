import { CodeXml, Construction, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { platformConfig } from '@/config/platform.config';

export function HomePage() {
  const { t } = useTranslation();

  return (
    <main className="grid min-h-screen place-items-center px-6 py-12">
      <section className="w-full max-w-3xl rounded-[var(--radius)] border bg-surface p-8 shadow-sm sm:p-12">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">
          <Construction aria-hidden="true" size={16} />
          {t('status')}
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-6xl">
          {platformConfig.name}
        </h1>
        <p className="mt-4 text-xl sm:text-2xl">{platformConfig.slogan}</p>
        <div className="mt-10 space-y-3 text-muted-foreground">
          <p className="flex items-center gap-2">
            <CodeXml aria-hidden="true" size={20} />
            {t('openSource')}
          </p>
          <p>{t('license')}</p>
        </div>
        <a
          className="mt-8 inline-flex items-center gap-2 font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2"
          href={platformConfig.repositoryUrl}
          rel="noreferrer"
          target="_blank"
        >
          {t('repository')} <ExternalLink aria-hidden="true" size={16} />
        </a>
        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          <Link className="font-medium text-primary hover:underline" to="/login">
            {t('navigation.accessAccount')}
          </Link>
          <Link className="text-muted-foreground hover:underline" to="/privacy">
            {t('navigation.privacy')}
          </Link>
          <Link className="text-muted-foreground hover:underline" to="/terms">
            {t('navigation.terms')}
          </Link>
        </div>
      </section>
    </main>
  );
}
