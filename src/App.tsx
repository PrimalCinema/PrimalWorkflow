import { useCallback, useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { NoteModal } from './components/NoteModal';
import { NotesSection } from './components/NotesSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { getDictionary } from './content/loader';
import type {
  Language,
  PageRoute,
  ProjectCategory,
} from './i18n/translations';
import {
  STORAGE_KEYS,
  findAdjacentIndex,
  formatHashForNote,
  formatHashForProject,
  formatHashForRoute,
  parseHashState,
  resolveLanguage,
  resolveTheme,
  type Theme,
} from './utils/preferences';

function readStoredValue(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const browserLanguages =
      typeof navigator !== 'undefined'
        ? navigator.languages?.length
          ? navigator.languages
          : navigator.language
        : undefined;
    return resolveLanguage(
      readStoredValue(STORAGE_KEYS.language),
      browserLanguages
    );
  });
  const [theme, setTheme] = useState<Theme>(() =>
    resolveTheme(readStoredValue(STORAGE_KEYS.theme))
  );
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseHashState(window.location.hash).route : 'home'
  );
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [inquiryProjectTitle, setInquiryProjectTitle] = useState<string | null>(
    null
  );

  const dict = useMemo(() => getDictionary(language), [language]);

  // Sync <html lang>, <title>, and meta description with active language
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = dict.meta.title;
    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute('content', dict.meta.description);
    }
    try {
      window.localStorage.setItem(STORAGE_KEYS.language, language);
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [language, dict.meta.title, dict.meta.description]);

  // Sync .dark class and color-scheme with active theme
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Sync active page and deep-link modals with browser URL hash
  useEffect(() => {
    let prevRoute: PageRoute | null = null;

    const applyHash = () => {
      const parsed = parseHashState(window.location.hash);
      const routeChanged = prevRoute !== null && prevRoute !== parsed.route;
      prevRoute = parsed.route;
      setActiveRoute(parsed.route);

      if (parsed.projectSlug) {
        const match = dict.projects.items.find(
          (item) => item.slug === parsed.projectSlug
        );
        setSelectedNoteId(null);
        setSelectedProjectId(match?.id ?? null);
      } else if (parsed.noteSlug) {
        const match = dict.notes.items.find(
          (item) => item.slug === parsed.noteSlug
        );
        setSelectedProjectId(null);
        setSelectedNoteId(match?.id ?? null);
      } else {
        setSelectedProjectId(null);
        setSelectedNoteId(null);
        if (routeChanged) {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      }
    };

    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, [dict.projects.items, dict.notes.items]);

  const navigateTo = useCallback((route: PageRoute) => {
    setSelectedProjectId(null);
    setSelectedNoteId(null);
    setActiveRoute(route);
    const nextHash = formatHashForRoute(route);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const selectedProject = useMemo(
    () =>
      selectedProjectId
        ? dict.projects.items.find((item) => item.id === selectedProjectId) ?? null
        : null,
    [dict.projects.items, selectedProjectId]
  );

  const selectedNote = useMemo(
    () =>
      selectedNoteId
        ? dict.notes.items.find((item) => item.id === selectedNoteId) ?? null
        : null,
    [dict.notes.items, selectedNoteId]
  );

  const openProject = useCallback((projectId: string, slug: string) => {
    setSelectedNoteId(null);
    setSelectedProjectId(projectId);
    window.history.replaceState(null, '', formatHashForProject(slug));
  }, []);

  const closeProject = useCallback(() => {
    setSelectedProjectId(null);
    if (window.location.hash.startsWith('#project-')) {
      window.history.replaceState(null, '', formatHashForRoute(activeRoute));
    }
  }, [activeRoute]);

  const navigateProject = useCallback(
    (direction: -1 | 1) => {
      const items = dict.projects.items;
      const idx = items.findIndex((item) => item.id === selectedProjectId);
      if (idx === -1) {
        return;
      }
      const nextItem = items[findAdjacentIndex(idx, items.length, direction)];
      if (nextItem) {
        setSelectedProjectId(nextItem.id);
        window.history.replaceState(null, '', formatHashForProject(nextItem.slug));
      }
    },
    [dict.projects.items, selectedProjectId]
  );

  const openNote = useCallback((noteId: string, slug: string) => {
    setSelectedProjectId(null);
    setSelectedNoteId(noteId);
    window.history.replaceState(null, '', formatHashForNote(slug));
  }, []);

  const closeNote = useCallback(() => {
    setSelectedNoteId(null);
    if (window.location.hash.startsWith('#note-')) {
      window.history.replaceState(null, '', formatHashForRoute(activeRoute));
    }
  }, [activeRoute]);

  const navigateNote = useCallback(
    (direction: -1 | 1) => {
      const items = dict.notes.items;
      const idx = items.findIndex((item) => item.id === selectedNoteId);
      if (idx === -1) {
        return;
      }
      const nextItem = items[findAdjacentIndex(idx, items.length, direction)];
      if (nextItem) {
        setSelectedNoteId(nextItem.id);
        window.history.replaceState(null, '', formatHashForNote(nextItem.slug));
      }
    },
    [dict.notes.items, selectedNoteId]
  );

  const handleProjectInquiry = useCallback(
    (projectTitle: string) => {
      setInquiryProjectTitle(projectTitle);
      setSelectedProjectId(null);
      setActiveRoute('about');
      window.history.pushState(null, '', formatHashForRoute('about'));
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    []
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink transition-colors duration-200">
      <Header
        t={dict.nav}
        activeRoute={activeRoute}
        onNavigate={navigateTo}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onThemeToggle={toggleTheme}
      />

      <main className="flex-1">
        {activeRoute === 'home' && (
          <HomePage
            dict={dict}
            onNavigate={navigateTo}
            onSelectProject={(project) => openProject(project.id, project.slug)}
            onSelectNote={(note) => openNote(note.id, note.slug)}
          />
        )}

        {activeRoute === 'projects' && (
          <ProjectsSection
            t={dict.projects}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSelectProject={(project) => openProject(project.id, project.slug)}
          />
        )}

        {activeRoute === 'notes' && (
          <NotesSection
            t={dict.notes}
            onSelectNote={(note) => openNote(note.id, note.slug)}
          />
        )}

        {activeRoute === 'about' && (
          <AboutSection
            t={dict.about}
            inquiryProjectTitle={inquiryProjectTitle}
            onClearInquiry={() => setInquiryProjectTitle(null)}
          />
        )}
      </main>

      <Footer t={dict.footer} />

      <ProjectModal
        project={selectedProject}
        telegramUrl={dict.about.telegramUrl}
        labels={dict.projects.modal}
        onClose={closeProject}
        onNavigate={navigateProject}
        onInquire={handleProjectInquiry}
      />

      <NoteModal
        note={selectedNote}
        labels={dict.notes.modal}
        onClose={closeNote}
        onNavigate={navigateNote}
      />
    </div>
  );
}
