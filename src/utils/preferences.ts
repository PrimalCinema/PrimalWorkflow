import type { Language, PageRoute, ProjectCategory, ProjectItem } from '../i18n/translations';

export type Theme = 'dark' | 'light';
export type NotesViewMode = 'list' | 'grid';

export const STORAGE_KEYS = {
  language: 'primalworkflow-lang',
  theme: 'primalworkflow-theme',
  notesView: 'primalworkflow-notes-view',
} as const;

export function resolveLanguage(
  stored: string | null | undefined,
  browserLanguages?: readonly (string | undefined | null)[] | string | null
): Language {
  if (stored === 'ru' || stored === 'en') {
    return stored;
  }

  const list = Array.isArray(browserLanguages)
    ? browserLanguages
    : browserLanguages
      ? [browserLanguages]
      : [];

  for (const raw of list) {
    const tag = (raw ?? '').trim().toLowerCase();
    if (!tag) {
      continue;
    }
    if (tag === 'ru' || tag.startsWith('ru-')) {
      return 'ru';
    }
    if (tag === 'en' || tag.startsWith('en-')) {
      return 'en';
    }
  }

  return 'en';
}

export function resolveTheme(stored: string | null | undefined): Theme {
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }
  return 'light';
}

export function resolveNotesViewMode(
  stored: string | null | undefined
): NotesViewMode {
  if (stored === 'list' || stored === 'grid') {
    return stored;
  }
  return 'list';
}

export function extractNoteTags(
  items: readonly { tag: string }[]
): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of items) {
    const label = item.tag.trim();
    if (!label) {
      continue;
    }
    const key = label.toLowerCase();
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    result.push(label);
  }
  return result;
}

export function filterNotesByTag<T extends { tag: string }>(
  items: readonly T[],
  activeTag: string
): T[] {
  const target = activeTag.trim().toLowerCase();
  if (!target || target === 'all') {
    return [...items];
  }
  return items.filter((item) => item.tag.trim().toLowerCase() === target);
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
