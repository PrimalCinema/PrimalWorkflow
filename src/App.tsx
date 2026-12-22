import { useCallback, useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NoteModal } from './components/NoteModal';
import { NotesSection } from './components/NotesSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { getDictionary } from './content/loader';
import type { Language, ProjectCategory } from './i18n/translations';
import {
  STORAGE_KEYS,
  findAdjacentIndex,
  formatHashForNote,
  formatHashForProject,
  parseDeepLinkHash,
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
  const [language, setLanguage] = useState<Language>(() =>
    resolveLanguage(readStoredValue(STORAGE_KEYS.language))
  );
  const [theme, setTheme] = useState<Theme>(() =>
    resolveTheme(readStoredValue(STORAGE_KEYS.theme))
  );
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);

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

  // Restore deep link modal if URL hash references a project or note
  useEffect(() => {
    const applyHash = () => {
      const parsed = parseDeepLinkHash(window.location.hash);
      if (!parsed) {
        return;
      }
      if (parsed.type === 'project') {
        const match = dict.projects.items.find(
          (item) => item.slug === parsed.slug
        );
        if (match) {
          setSelectedNoteId(null);
          setSelectedProjectId(match.id);
        }
      } else {
        const match = dict.notes.items.find(
          (item) => item.slug === parsed.slug
        );
        if (match) {
          setSelectedProjectId(null);
          setSelectedNoteId(match.id);
        }
      }
    };

    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, [dict.projects.items, dict.notes.items]);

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
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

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
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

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

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-ink transition-colors duration-200">
      <Header
        t={dict.nav}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onThemeToggle={toggleTheme}
      />

      <main>
        <Hero t={dict.hero} />
        <ProjectsSection
          t={dict.projects}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectProject={(project) => openProject(project.id, project.slug)}
        />
        <NotesSection
          t={dict.notes}
          onSelectNote={(note) => openNote(note.id, note.slug)}
        />
        <AboutSection t={dict.about} />
      </main>

      <Footer t={dict.footer} />

      <ProjectModal
        project={selectedProject}
        labels={dict.projects.modal}
        onClose={closeProject}
        onNavigate={navigateProject}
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
