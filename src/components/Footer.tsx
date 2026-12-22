import React from 'react';
import { ArrowUp } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/translations';

interface FooterProps {
  t: TranslationDictionary['footer'];
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <p className="text-xs text-muted">{t.copyright}</p>

        <nav
          aria-label={t.socialNavLabel}
          className="flex flex-wrap items-center gap-6 font-mono text-xs"
        >
          <a
            href={t.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors duration-150 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            {t.telegram}
          </a>
          <a
            href={t.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors duration-150 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            {t.github}
          </a>
          <a
            href={`mailto:${t.emailAddress}`}
            className="text-muted transition-colors duration-150 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            {t.email}
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap text-ink transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            <span>{t.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </nav>
      </div>
    </footer>
  );
};
