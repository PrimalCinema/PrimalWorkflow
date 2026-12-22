import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type {
  Language,
  PageRoute,
  TranslationDictionary,
} from '../i18n/translations';
import { formatHashForRoute, type Theme } from '../utils/preferences';

interface HeaderProps {
  t: TranslationDictionary['nav'];
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: Theme;
  onThemeToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  t,
  activeRoute,
  onNavigate,
  language,
  onLanguageChange,
  theme,
  onThemeToggle,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const navLinks: Array<{ route: PageRoute; label: string }> = [
    { route: 'home', label: t.home },
    { route: 'projects', label: t.projects },
    { route: 'notes', label: t.notes },
    { route: 'about', label: t.about },
  ];

  const handleRouteClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'border-b border-line bg-canvas/90 backdrop-blur-md'
          : 'border-b border-line/60 bg-canvas/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-6 px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          onClick={(e) => handleRouteClick(e, 'home')}
          className="flex shrink-0 flex-col justify-center leading-none transition-opacity duration-150 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          <span className="whitespace-nowrap text-base font-semibold tracking-tight text-ink sm:text-[17px]">
            PrimalWorkflow
          </span>
          <span className="mt-1 whitespace-nowrap text-xs font-medium tracking-[0.08em] text-muted sm:text-[13px]">
            {t.tagline}
          </span>
        </a>

        {/* Zone 2: Desktop page navigation */}
        <nav
          aria-label={t.primaryNavLabel}
          className="hidden items-center gap-7 md:flex lg:gap-8"
        >
          {navLinks.map((link) => {
            const isActive = activeRoute === link.route;
            return (
              <a
                key={link.route}
                href={formatHashForRoute(link.route)}
                onClick={(e) => handleRouteClick(e, link.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language & theme controls + mobile trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <div
            role="group"
            aria-label={t.languageGroupLabel}
            className="flex items-center font-mono text-xs tracking-wide"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`min-h-10 min-w-9 shrink-0 whitespace-nowrap px-1.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
                language === 'en'
                  ? 'font-medium text-ink underline decoration-accent decoration-1 underline-offset-4'
                  : 'text-subtle hover:text-ink'
              }`}
            >
              EN
            </button>
            <span aria-hidden="true" className="select-none text-line-strong">
              |
            </span>
            <button
              type="button"
              onClick={() => onLanguageChange('ru')}
              aria-pressed={language === 'ru'}
              className={`min-h-10 min-w-9 shrink-0 whitespace-nowrap px-1.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
                language === 'ru'
                  ? 'font-medium text-ink underline decoration-accent decoration-1 underline-offset-4'
                  : 'text-subtle hover:text-ink'
              }`}
            >
              RU
            </button>
          </div>

          <button
            type="button"
            onClick={onThemeToggle}
            aria-label={theme === 'dark' ? t.switchToLight : t.switchToDark}
            title={theme === 'dark' ? t.switchToLight : t.switchToDark}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-muted transition-colors duration-150 hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            {theme === 'dark' ? (
              <Sun className="h-[17px] w-[17px]" strokeWidth={1.75} />
            ) : (
              <Moon className="h-[17px] w-[17px]" strokeWidth={1.75} />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-ink transition-colors duration-150 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label={t.primaryNavLabel}
          className="border-y border-line-strong bg-canvas px-6 py-3 shadow-lg md:hidden"
        >
          <ul className="flex flex-col divide-y divide-line">
            {navLinks.map((link) => {
              const isActive = activeRoute === link.route;
              return (
                <li key={link.route}>
                  <a
                    href={formatHashForRoute(link.route)}
                    onClick={(e) => handleRouteClick(e, link.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-12 items-center justify-between text-base font-medium transition-colors duration-150 ${
                      isActive ? 'text-accent' : 'text-ink hover:text-accent'
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
};
