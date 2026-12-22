export type Language = 'en' | 'ru';

export type ProjectCategory = 'all' | 'tools' | 'light' | 'experiments';

export interface PrincipleJson {
  number: string;
  title: string;
  description: string;
}

export interface SiteLocaleJson {
  heroKicker: string;
  heroHeadline: string;
  heroSubtitle: string;
  heroImageCaption: string;
  heroImageAlt: string;
  aboutLead: string;
  aboutBody: string;
  focusValue: string;
  principles: PrincipleJson[];
}

export interface SiteContentJson {
  domain: string;
  email: string;
  githubUrl: string;
  heroImage: string;
  en: SiteLocaleJson;
  ru: SiteLocaleJson;
}

export interface ProjectSpecJson {
  label: string;
  value: string;
}

export interface ProjectLocaleJson {
  title: string;
  summary: string;
  role: string;
  status: string;
  imageAlt: string;
  paragraphs: string[];
  specs: ProjectSpecJson[];
  outcome: string;
}

export interface ProjectContentJson {
  slug: string;
  category: Exclude<ProjectCategory, 'all'>;
  year: string;
  order?: number;
  image?: string;
  en: ProjectLocaleJson;
  ru: ProjectLocaleJson;
}

export interface NoteLocaleJson {
  title: string;
  tag: string;
  readTime: string;
  excerpt: string;
  paragraphs: string[];
  keyTakeaway: string;
}

export interface NoteContentJson {
  slug: string;
  date: string;
  published?: boolean;
  en: NoteLocaleJson;
  ru: NoteLocaleJson;
}
