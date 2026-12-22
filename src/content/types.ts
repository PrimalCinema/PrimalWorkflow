export type Language = 'en' | 'ru';

export type ProjectCategory = 'all' | 'tools' | 'light' | 'experiments';

export type PageRoute = 'home' | 'projects' | 'notes' | 'about';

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
  telegramUrl?: string;
  telegramHandle?: string;
  githubUrl: string;
  heroImage: string;
  en?: Partial<SiteLocaleJson>;
  ru?: Partial<SiteLocaleJson>;
}

export interface ProjectSpecJson {
  label: string;
  value: string;
}

export type MediaKind = 'image' | 'video' | 'embed';

export interface ProjectMediaJson {
  src?: string;
  file?: string;
  url?: string;
  kind?: 'image' | 'video';
  poster?: string;
  caption?: string;
  captionEn?: string;
  captionRu?: string;
}

export type AvailabilityStatus =
  | 'in_progress'
  | 'made_to_order'
  | 'in_stock'
  | 'out_of_stock';

export interface ProjectFinishJson {
  id?: string;
  color?: string;
  labelEn?: string;
  labelRu?: string;
  availabilityStatus?: AvailabilityStatus;
  availabilityEn?: string;
  availabilityRu?: string;
  priceEn?: string;
  priceRu?: string;
  image?: string;
}

export interface ProjectLocaleJson {
  title: string;
  summary: string;
  role?: string;
  status?: string;
  availability?: string;
  price?: string;
  imageAlt?: string;
  paragraphs?: string[];
  specs?: ProjectSpecJson[];
  outcome?: string;
}

export interface ProjectContentJson {
  slug: string;
  category: Exclude<ProjectCategory, 'all'>;
  year?: string;
  order?: number;
  featured?: boolean;
  availabilityStatus?: AvailabilityStatus;
  image?: string;
  gallery?: ProjectMediaJson[];
  finishes?: ProjectFinishJson[];
  en?: Partial<ProjectLocaleJson>;
  ru?: Partial<ProjectLocaleJson>;
}

export interface NoteLocaleJson {
  title: string;
  tag: string;
  readTime: string;
  excerpt: string;
  imageAlt?: string;
  paragraphs?: string[];
  keyTakeaway?: string;
}

export interface NoteContentJson {
  slug: string;
  date: string;
  published?: boolean;
  image?: string;
  gallery?: ProjectMediaJson[];
  en?: Partial<NoteLocaleJson>;
  ru?: Partial<NoteLocaleJson>;
}
