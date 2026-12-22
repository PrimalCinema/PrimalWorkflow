import type { Language, PageRoute, ProjectCategory, ProjectItem } from '../i18n/translations';

export type Theme = 'dark' | 'light';

export const STORAGE_KEYS = {
  language: 'primalworkflow-lang',
  theme: 'primalworkflow-theme',
} as const;

export function resolveLanguage(stored: string | null | undefined): Language {
  if (stored === 'ru' || stored === 'en') {
    return stored;
  }
  return 'en';
}

export function resolveTheme(stored: string | null | undefined): Theme {
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }
  return 'dark';
}

export function filterProjects(
  items: readonly ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'all') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function findAdjacentIndex(
  currentIndex: number,
  length: number,
  direction: -1 | 1
): number {
  if (length <= 0) {
    return -1;
  }
  return (currentIndex + direction + length) % length;
}

export function formatHashForRoute(route: PageRoute): string {
  return route === 'home' ? '#home' : `#${route}`;
}

export function formatHashForProject(slug: string): string {
  return `#project-${encodeURIComponent(slug)}`;
}

export function formatHashForNote(slug: string): string {
  return `#note-${encodeURIComponent(slug)}`;
}

export function parseHashState(
  hash: string
): {
  route: PageRoute;
  projectSlug: string | null;
  noteSlug: string | null;
} {
  const cleaned = hash.trim().toLowerCase();
  if (cleaned === '#projects') {
    return { route: 'projects', projectSlug: null, noteSlug: null };
  }
  if (cleaned === '#notes') {
    return { route: 'notes', projectSlug: null, noteSlug: null };
  }
  if (cleaned === '#about' || cleaned === '#contact') {
    return { route: 'about', projectSlug: null, noteSlug: null };
  }
  if (cleaned.startsWith('#project-')) {
    const rawSlug = hash.trim().slice('#project-'.length);
    const slug = decodeURIComponent(rawSlug);
    return { route: 'projects', projectSlug: slug || null, noteSlug: null };
  }
  if (cleaned.startsWith('#note-')) {
    const rawSlug = hash.trim().slice('#note-'.length);
    const slug = decodeURIComponent(rawSlug);
    return { route: 'notes', projectSlug: null, noteSlug: slug || null };
  }
  return { route: 'home', projectSlug: null, noteSlug: null };
}

export function parseDeepLinkHash(
  hash: string
): { type: 'project' | 'note'; slug: string } | null {
  const parsed = parseHashState(hash);
  if (parsed.projectSlug) {
    return { type: 'project', slug: parsed.projectSlug };
  }
  if (parsed.noteSlug) {
    return { type: 'note', slug: parsed.noteSlug };
  }
  return null;
}
