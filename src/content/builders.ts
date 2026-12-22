import type {
  NoteItem,
  ProjectFinishItem,
  ProjectItem,
  ProjectMediaItem,
  UiTranslations,
} from '../i18n/translations';
import type {
  AvailabilityStatus,
  Language,
  MediaKind,
  NoteContentJson,
  ProjectContentJson,
  ProjectFinishJson,
  ProjectMediaJson,
  SiteContentJson,
  SiteLocaleJson,
} from './types';

export const AVAILABILITY_STATUS_LABELS: Record<
  AvailabilityStatus,
  Record<Language, string>
> = {
  in_progress: {
    en: 'In progress',
    ru: 'В процессе',
  },
  made_to_order: {
    en: 'Made to order',
    ru: 'Под заказ',
  },
  in_stock: {
    en: 'In stock',
    ru: 'В наличии',
  },
  out_of_stock: {
    en: 'Out of stock',
    ru: 'Нет в наличии',
  },
};

export function resolveAvailabilityLabel(
  status: AvailabilityStatus | undefined | null,
  fallbackText: string | undefined | null,
  language: Language
): string {
  if (status && status in AVAILABILITY_STATUS_LABELS) {
    return AVAILABILITY_STATUS_LABELS[status][language];
  }
  return (fallbackText ?? '').trim();
}

export const DEFAULT_TELEGRAM_URL = 'https://t.me/Primallongboards';
export const DEFAULT_TELEGRAM_HANDLE = '@Primallongboards';

const VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v|ogv)(?:[?#].*)?$/i;
const YOUTUBE_RE =
  /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/i;
const VIMEO_RE = /(?:player\.)?vimeo\.com\/(?:video\/)?(\d{5,})/i;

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

export function classifyMediaItem(
  rawUrl: string | undefined | null,
  explicitKind?: 'image' | 'video'
): { kind: MediaKind; url: string } | null {
  const trimmed = (rawPathOrUrl(rawUrl) ?? '').trim();
  if (!trimmed) {
    return null;
  }

  const ytMatch = trimmed.match(YOUTUBE_RE);
  if (ytMatch?.[1]) {
    return {
      kind: 'embed',
      url: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?rel=0`,
    };
  }

  const vimeoMatch = trimmed.match(VIMEO_RE);
  if (vimeoMatch?.[1]) {
    return {
      kind: 'embed',
      url: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
    };
  }

  const resolved = resolveMediaUrl(trimmed);
  if (explicitKind === 'video' || VIDEO_EXT_RE.test(trimmed)) {
    return { kind: 'video', url: resolved };
  }

  return { kind: 'image', url: resolved };
}

function rawPathOrUrl(value: string | undefined | null): string {
  return typeof value === 'string' ? value : '';
}

export function buildProjectGallery(
  entry: Pick<ProjectContentJson, 'slug' | 'image' | 'gallery'>,
  language: Language,
  fallbackTitle: string,
  coverAlt: string
): ProjectMediaItem[] {
  const items: ProjectMediaItem[] = [];
  const seen = new Set<string>();

  const pushUnique = (
    raw: string | undefined,
    kindHint: 'image' | 'video' | undefined,
    poster: string | undefined,
    caption: string,
    alt: string
  ) => {
    const classified = classifyMediaItem(raw, kindHint);
    if (!classified || seen.has(classified.url)) {
      return;
    }
    seen.add(classified.url);
    items.push({
      id: `${entry.slug}-media-${items.length}`,
      kind: classified.kind,
      url: classified.url,
      posterUrl: resolveMediaUrl(poster),
      caption: caption.trim(),
      alt: alt.trim() || fallbackTitle,
    });
  };

  if (entry.image) {
    pushUnique(entry.image, 'image', undefined, '', coverAlt);
  }

  if (Array.isArray(entry.gallery)) {
    entry.gallery.forEach((rawItem: ProjectMediaJson | string) => {
      if (typeof rawItem === 'string') {
        pushUnique(rawItem, undefined, undefined, '', fallbackTitle);
        return;
      }
      const source = rawItem.src || rawItem.file || rawItem.url || '';
      const localizedCaption =
        language === 'ru'
          ? rawItem.captionRu || rawItem.caption || rawItem.captionEn || ''
          : rawItem.captionEn || rawItem.caption || rawItem.captionRu || '';
      pushUnique(
        source,
        rawItem.kind,
        rawItem.poster,
        localizedCaption,
        localizedCaption || fallbackTitle
      );
    });
  }

  return items;
}

export function buildProjectFinishes(
  finishes: readonly ProjectFinishJson[] | undefined,
  language: Language
): ProjectFinishItem[] {
  if (!Array.isArray(finishes)) {
    return [];
  }

  return finishes
    .map((finish, index): ProjectFinishItem | null => {
      const label =
        language === 'ru'
          ? (finish.labelRu || finish.labelEn || '').trim()
          : (finish.labelEn || finish.labelRu || '').trim();
      if (!label) {
        return null;
      }
      const fallbackAvailability =
        language === 'ru'
          ? (finish.availabilityRu ?? finish.availabilityEn ?? '').trim()
          : (finish.availabilityEn ?? finish.availabilityRu ?? '').trim();
      const availability = resolveAvailabilityLabel(
        finish.availabilityStatus,
        fallbackAvailability,
        language
      );
      const price =
        language === 'ru'
          ? (finish.priceRu ?? finish.priceEn ?? '').trim()
          : (finish.priceEn ?? finish.priceRu ?? '').trim();
      const rawColor = (finish.color ?? '').trim();
      const color = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(rawColor)
        ? rawColor
        : '#52525b';
      const id = (finish.id ?? '').trim() || `finish-${index + 1}`;

      return {
        id,
        label,
        color,
        availabilityStatus: finish.availabilityStatus,
        availability,
        price,
        imageUrl: resolveMediaUrl(finish.image),
      };
    })
    .filter((item): item is ProjectFinishItem => item !== null);
}

export function buildTelegramInquiryUrl(
  rawTelegram: string | undefined | null,
  message?: string
): string {
  const cleaned = (rawTelegram ?? '').trim() || DEFAULT_TELEGRAM_URL;
  let baseUrl = DEFAULT_TELEGRAM_URL;

  if (cleaned.startsWith('https://t.me/') || cleaned.startsWith('http://t.me/')) {
    baseUrl = cleaned.split('?')[0]!.replace(/^http:\/\//i, 'https://');
  } else if (cleaned.startsWith('@')) {
    baseUrl = `https://t.me/${cleaned.slice(1)}`;
  } else if (/^[A-Za-z0-9_]{4,}$/.test(cleaned)) {
    baseUrl = `https://t.me/${cleaned}`;
  }

  const trimmedMessage = (message ?? '').trim();
  if (!trimmedMessage) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(trimmedMessage)}`;
}

export function buildProjectItems(
  entries: readonly ProjectContentJson[],
  language: Language,
  categoryLabels: UiTranslations['projects']['filters']
): ProjectItem[] {
  const fallbackLanguage: Language = language === 'en' ? 'ru' : 'en';

  return [...entries]
    .sort((a, b) => {
      const orderDiff = (a.order ?? 999) - (b.order ?? 999);
      if (orderDiff !== 0) {
        return orderDiff;
      }
      const yearDiff = Number(b.year ?? 0) - Number(a.year ?? 0);
      if (yearDiff !== 0 && Number.isFinite(yearDiff)) {
        return yearDiff;
      }
      return a.slug.localeCompare(b.slug);
    })
    .map((entry) => {
      const primary = entry[language];
      const fallback = entry[fallbackLanguage];
      const title = primary?.title || fallback?.title || entry.slug;
      const summary = primary?.summary || fallback?.summary || '';
      const role = primary?.role || fallback?.role || '';
      const status = primary?.status || fallback?.status || '';
      const fallbackAvailability = (
        primary?.availability ??
        fallback?.availability ??
        ''
      ).trim();
      const availability = resolveAvailabilityLabel(
        entry.availabilityStatus,
        fallbackAvailability,
        language
      );
      const price = (primary?.price ?? fallback?.price ?? '').trim();
      const imageAlt = primary?.imageAlt || fallback?.imageAlt || title;
      const paragraphs = Array.isArray(primary?.paragraphs)
        ? primary.paragraphs
        : Array.isArray(fallback?.paragraphs)
          ? fallback.paragraphs
          : [];
      const specs = Array.isArray(primary?.specs)
        ? primary.specs
        : Array.isArray(fallback?.specs)
          ? fallback.specs
          : [];
      const outcome = primary?.outcome || fallback?.outcome || '';
      const gallery = buildProjectGallery(entry, language, title, imageAlt);
      const finishes = buildProjectFinishes(entry.finishes, language);

      return {
        id: entry.slug,
        slug: entry.slug,
        category: entry.category,
        categoryLabel: categoryLabels[entry.category],
        year: entry.year ?? '',
        featured: Boolean(entry.featured),
        title,
        summary,
        role,
        status,
        availabilityStatus: entry.availabilityStatus,
        availability,
        price,
        imageUrl: resolveMediaUrl(entry.image) || (gallery[0]?.kind === 'image' ? gallery[0].url : ''),
        imageAlt,
        gallery,
        finishes,
        paragraphs,
        specs,
        outcome,
      };
    });
}

export function selectFeaturedProjects(
  items: readonly ProjectItem[],
  limit = 3
): ProjectItem[] {
  const flagged = items.filter((item) => item.featured);
  if (flagged.length >= limit) {
    return flagged.slice(0, limit);
  }
  const rest = items.filter((item) => !item.featured);
  return [...flagged, ...rest].slice(0, limit);
}

export function buildNoteItems(
  entries: readonly NoteContentJson[],
  language: Language
): NoteItem[] {
  const fallbackLanguage: Language = language === 'en' ? 'ru' : 'en';

  return [...entries]
    .filter((entry) => entry.published !== false)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((entry) => {
      const primary = entry[language];
      const fallback = entry[fallbackLanguage];
      const title = primary?.title || fallback?.title || entry.slug;
      const tag = primary?.tag || fallback?.tag || '';
      const readTime = primary?.readTime || fallback?.readTime || '';
      const excerpt = primary?.excerpt || fallback?.excerpt || '';
      const imageAlt = primary?.imageAlt || fallback?.imageAlt || title;
      const gallery = buildProjectGallery(entry, language, title, imageAlt);
      const paragraphs = Array.isArray(primary?.paragraphs)
        ? primary.paragraphs
        : Array.isArray(fallback?.paragraphs)
          ? fallback.paragraphs
          : [];
      const keyTakeaway = (primary?.keyTakeaway ?? fallback?.keyTakeaway ?? '').trim();

      return {
        id: entry.slug,
        slug: entry.slug,
        date: entry.date,
        tag,
        readTime,
        title,
        excerpt,
        imageUrl:
          resolveMediaUrl(entry.image) ||
          (gallery[0]?.kind === 'image' ? gallery[0].url : ''),
        imageAlt,
        gallery,
        paragraphs,
        keyTakeaway,
      };
    });
}

const EMPTY_SITE_LOCALE: SiteLocaleJson = {
  heroKicker: '',
  heroHeadline: 'PrimalWorkflow',
  heroSubtitle: '',
  heroImageCaption: '',
  heroImageAlt: 'PrimalWorkflow',
  aboutLead: '',
  aboutBody: '',
  focusValue: '',
  principles: [],
};

export function buildSiteMeta(site: SiteContentJson, language: Language) {
  const fallbackLanguage: Language = language === 'en' ? 'ru' : 'en';
  const primary = site[language] ?? {};
  const fallback = site[fallbackLanguage] ?? {};
  const telegramUrl = buildTelegramInquiryUrl(site.telegramUrl);
  const telegramHandle =
    (site.telegramHandle ?? '').trim() || DEFAULT_TELEGRAM_HANDLE;

  return {
    domain: site.domain,
    email: site.email,
    telegramUrl,
    telegramHandle,
    githubUrl: site.githubUrl,
    heroImage: resolveMediaUrl(site.heroImage),
    heroKicker: primary.heroKicker ?? fallback.heroKicker ?? EMPTY_SITE_LOCALE.heroKicker,
    heroHeadline:
      primary.heroHeadline ?? fallback.heroHeadline ?? EMPTY_SITE_LOCALE.heroHeadline,
    heroSubtitle:
      primary.heroSubtitle ?? fallback.heroSubtitle ?? EMPTY_SITE_LOCALE.heroSubtitle,
    heroImageCaption:
      primary.heroImageCaption ??
      fallback.heroImageCaption ??
      EMPTY_SITE_LOCALE.heroImageCaption,
    heroImageAlt:
      primary.heroImageAlt ?? fallback.heroImageAlt ?? EMPTY_SITE_LOCALE.heroImageAlt,
    aboutLead: primary.aboutLead ?? fallback.aboutLead ?? EMPTY_SITE_LOCALE.aboutLead,
    aboutBody: primary.aboutBody ?? fallback.aboutBody ?? EMPTY_SITE_LOCALE.aboutBody,
    focusValue: primary.focusValue ?? fallback.focusValue ?? EMPTY_SITE_LOCALE.focusValue,
    principles: Array.isArray(primary.principles)
      ? primary.principles
      : Array.isArray(fallback.principles)
        ? fallback.principles
        : EMPTY_SITE_LOCALE.principles,
  };
}

export function formatAvailabilityLabel(
  availability: string | undefined,
  price: string | undefined
): string {
  const cleanAvailability = (availability ?? '').trim();
  const cleanPrice = (price ?? '').trim();
  if (cleanAvailability && cleanPrice) {
    return `${cleanAvailability} · ${cleanPrice}`;
  }
  return cleanAvailability || cleanPrice;
}
