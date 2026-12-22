import type { Language, ProjectCategory, ProjectItem } from '../i18n/translations';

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

export function formatHashForProject(slug: string): string {
  return `#project-${encodeURIComponent(slug)}`;
}

export function formatHashForNote(slug: string): string {
  return `#note-${encodeURIComponent(slug)}`;
}

export function parseDeepLinkHash(
  hash: string
): { type: 'project' | 'note'; slug: string } | null {
  const cleaned = hash.trim();
  if (cleaned.startsWith('#project-')) {
    const slug = decodeURIComponent(cleaned.slice('#project-'.length));
    return slug ? { type: 'project', slug } : null;
  }
  if (cleaned.startsWith('#note-')) {
    const slug = decodeURIComponent(cleaned.slice('#note-'.length));
    return slug ? { type: 'note', slug } : null;
  }
  return null;
}
