import type {
  NoteItem,
  ProjectItem,
  UiTranslations,
} from '../i18n/translations';
import type {
  Language,
  NoteContentJson,
  ProjectContentJson,
  SiteContentJson,
} from './types';

export function resolveMediaUrl(rawPath: string | undefined | null): string {
  const trimmed = (rawPath ?? '').trim();
  if (!trimmed) {
    return '';
  }
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('../')
  ) {
    return trimmed;
  }
  if (trimmed.startsWith('/')) {
    return `.${trimmed}`;
  }
  return `./${trimmed}`;
}

export function buildProjectItems(
  entries: readonly ProjectContentJson[],
  language: Language,
  categoryLabels: UiTranslations['projects']['filters']
): ProjectItem[] {
  return [...entries]
    .sort((a, b) => {
      const orderDiff = (a.order ?? 999) - (b.order ?? 999);
      if (orderDiff !== 0) {
        return orderDiff;
      }
      const yearDiff = Number(b.year) - Number(a.year);
      if (yearDiff !== 0 && Number.isFinite(yearDiff)) {
        return yearDiff;
      }
      return a.slug.localeCompare(b.slug);
    })
    .map((entry) => {
      const loc = entry[language];
      return {
        id: entry.slug,
        slug: entry.slug,
        category: entry.category,
        categoryLabel: categoryLabels[entry.category],
        year: entry.year,
        title: loc.title,
        summary: loc.summary,
        role: loc.role,
        status: loc.status,
        imageUrl: resolveMediaUrl(entry.image),
        imageAlt: loc.imageAlt || loc.title,
        paragraphs: loc.paragraphs,
        specs: loc.specs,
        outcome: loc.outcome,
      };
    });
}

export function buildNoteItems(
  entries: readonly NoteContentJson[],
  language: Language
): NoteItem[] {
  return [...entries]
    .filter((entry) => entry.published !== false)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((entry) => {
      const loc = entry[language];
      return {
        id: entry.slug,
        slug: entry.slug,
        date: entry.date,
        tag: loc.tag,
        readTime: loc.readTime,
        title: loc.title,
        excerpt: loc.excerpt,
        paragraphs: loc.paragraphs,
        keyTakeaway: loc.keyTakeaway,
      };
    });
}

export function buildSiteMeta(site: SiteContentJson, language: Language) {
  const loc = site[language];
  return {
    domain: site.domain,
    email: site.email,
    githubUrl: site.githubUrl,
    heroImage: resolveMediaUrl(site.heroImage),
    ...loc,
  };
}
