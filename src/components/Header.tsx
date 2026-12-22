import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { Language, TranslationDictionary } from '../i18n/translations';
import type { Theme } from '../utils/preferences';

interface HeaderProps {
  t: TranslationDictionary['nav'];
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: Theme;
  onThemeToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  t,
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

  const navLinks = [
    { href: '#home', label: t.home },
    { href: '#projects', label: t.projects },
    { href: '#notes', label: t.notes },
    { href: '#about', label: t.about },
  ];

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'border-b border-line bg-canvas/90 backdrop-blur-md'
          : 'border-b border-transparent bg-canvas/70 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="shrink-0 whitespace-nowrap text-base font-semibold tracking-tight text-ink transition-opacity duration-150 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:text-[17px]"
        >
          PrimalWorkflow
        </a>

        {/* Zone 2: Desktop navigation */}
        <nav
          aria-label={t.primaryNavLabel}
          className="hidden items-center gap-8 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative shrink-0 whitespace-nowrap py-1 text-sm font-medium text-muted transition-colors duration-150 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />
            </a>
          ))}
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
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex min-h-12 items-center justify-between text-base font-medium text-ink transition-colors duration-150 hover:text-accent"
                >
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
