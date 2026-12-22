export type { Language, PageRoute, ProjectCategory } from '../content/types';
import type {
  AvailabilityStatus,
  Language,
  PrincipleJson,
  ProjectCategory,
} from '../content/types';

export interface ProjectMediaItem {
  id: string;
  kind: 'image' | 'video' | 'embed';
  url: string;
  posterUrl: string;
  caption: string;
  alt: string;
}

export interface ProjectFinishItem {
  id: string;
  label: string;
  color: string;
  availabilityStatus?: AvailabilityStatus;
  availability: string;
  price: string;
  imageUrl: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  featured: boolean;
  title: string;
  summary: string;
  role: string;
  status: string;
  availabilityStatus?: AvailabilityStatus;
  availability: string;
  price: string;
  imageUrl: string;
  imageAlt: string;
  gallery: ProjectMediaItem[];
  finishes: ProjectFinishItem[];
  paragraphs: string[];
  specs: Array<{ label: string; value: string }>;
  outcome: string;
}

export interface NoteItem {
  id: string;
  slug: string;
  date: string;
  tag: string;
  readTime: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  imageAlt: string;
  gallery: ProjectMediaItem[];
  paragraphs: string[];
  keyTakeaway: string;
}

export interface UiTranslations {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    tagline: string;
    home: string;
    projects: string;
    notes: string;
    about: string;
    openMenu: string;
    closeMenu: string;
    switchToLight: string;
    switchToDark: string;
    languageGroupLabel: string;
    primaryNavLabel: string;
  };
  hero: {
    primaryCta: string;
    secondaryCta: string;
  };
  home: {
    featuredProjectsTitle: string;
    featuredProjectsIntro: string;
    viewAllProjects: string;
    latestNotesTitle: string;
    latestNotesIntro: string;
    viewAllNotes: string;
  };
  projects: {
    sectionTitle: string;
    sectionIntro: string;
    filterLabel: string;
    filters: Record<ProjectCategory, string>;
    openCase: string;
    emptyState: string;
    modal: {
      close: string;
      overviewLabel: string;
      specsLabel: string;
      outcomeLabel: string;
      availabilityLabel: string;
      finishLabel: string;
      inquireCta: string;
      inquireMessagePrefix: string;
      inquireFinishLabel: string;
      contactPageCta: string;
      prevMedia: string;
      nextMedia: string;
      mediaGalleryLabel: string;
      expandPhoto: string;
      closeLightbox: string;
      videoBadge: string;
      copyLink: string;
      copied: string;
      prev: string;
      next: string;
      dialogLabel: string;
    };
  };
  notes: {
    sectionTitle: string;
    sectionIntro: string;
    readNote: string;
    emptyState: string;
    emptyTagState: string;
    allTags: string;
    tagFilterLabel: string;
    viewModeLabel: string;
    viewList: string;
    viewGrid: string;
    modal: {
      close: string;
      takeawayLabel: string;
      noBodyHint: string;
      prevMedia: string;
      nextMedia: string;
      mediaGalleryLabel: string;
      expandPhoto: string;
      closeLightbox: string;
      videoBadge: string;
      copyLink: string;
      copied: string;
      prev: string;
      next: string;
      dialogLabel: string;
    };
  };
  about: {
    sectionTitle: string;
    contactTitle: string;
    contactIntro: string;
    openTelegram: string;
    copyEmail: string;
    emailCopied: string;
    sendEmail: string;
    openGithub: string;
    responseNote: string;
    inquiryBannerLabel: string;
    inquiryClear: string;
    inquirySubjectPrefix: string;
    colophon: {
      domainLabel: string;
      focusLabel: string;
      contactLabel: string;
    };
  };
  footer: {
    copyright: string;
    telegram: string;
    github: string;
    email: string;
    backToTop: string;
    socialNavLabel: string;
  };
}

export interface TranslationDictionary {
  meta: UiTranslations['meta'];
  nav: UiTranslations['nav'];
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageUrl: string;
    imageAlt: string;
    imageCaption: string;
  };
  home: UiTranslations['home'];
  projects: UiTranslations['projects'] & {
    items: ProjectItem[];
    featuredItems: ProjectItem[];
  };
  notes: UiTranslations['notes'] & {
    items: NoteItem[];
    latestItems: NoteItem[];
  };
  about: UiTranslations['about'] & {
    lead: string;
    body: string;
    principles: PrincipleJson[];
    colophon: {
      domainLabel: string;
      domain: string;
      focusLabel: string;
      focusValue: string;
      contactLabel: string;
      email: string;
    };
    telegramUrl: string;
    telegramHandle: string;
    githubUrl: string;
  };
  footer: UiTranslations['footer'] & {
    telegramUrl: string;
    githubUrl: string;
    emailAddress: string;
  };
}

export const uiTranslations: Record<Language, UiTranslations> = {
  en: {
    meta: {
      title: 'PrimalWorkflow — Workflows, Light & Tools',
      description:
        'Independent studio and field notes by PrimalWorkflow. Quiet tools, desk lighting studies, precision fixtures, and minimal publishing workflows.',
    },
    nav: {
      tagline: 'Light Workshop',
      home: 'Home',
      projects: 'Projects',
      notes: 'Notes',
      about: 'About & Contact',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchToLight: 'Switch to light theme',
      switchToDark: 'Switch to dark theme',
      languageGroupLabel: 'Select language',
      primaryNavLabel: 'Primary navigation',
    },
    hero: {
      primaryCta: 'View Projects',
      secondaryCta: 'About & Contact',
    },
    home: {
      featuredProjectsTitle: 'Featured Projects',
      featuredProjectsIntro:
        'Three current builds and lighting studies from the workshop.',
      viewAllProjects: 'All projects',
      latestNotesTitle: 'Latest Notes',
      latestNotesIntro: 'Recent observations from the studio log.',
      viewAllNotes: 'All notes',
    },
    projects: {
      sectionTitle: 'Projects',
      sectionIntro:
        'Hardware prototypes, desk lighting rigs, and lightweight software utilities shaped through daily studio use.',
      filterLabel: 'Filter projects by category',
      filters: {
        all: 'All',
        tools: 'Tools',
        light: 'Light',
        experiments: 'Experiments',
      },
      openCase: 'Open case study',
      emptyState: 'No projects in this category yet.',
      modal: {
        close: 'Close project details',
        overviewLabel: 'Overview',
        specsLabel: 'Specifications',
        outcomeLabel: 'Result',
        availabilityLabel: 'Availability',
        finishLabel: 'Finish',
        inquireCta: 'Message on Telegram',
        inquireMessagePrefix: 'Hi! Interested in',
        inquireFinishLabel: 'Finish',
        contactPageCta: 'Contact page',
        prevMedia: 'Previous photo or video',
        nextMedia: 'Next photo or video',
        mediaGalleryLabel: 'Project media gallery',
        expandPhoto: 'Open photo full screen',
        closeLightbox: 'Close full screen preview',
        videoBadge: 'Video',
        copyLink: 'Copy link',
        copied: 'Link copied',
        prev: 'Previous project',
        next: 'Next project',
        dialogLabel: 'Project case study',
      },
    },
    notes: {
      sectionTitle: 'Notes & Journal',
      sectionIntro:
        'Short field observations on making tools, arranging desk light, and keeping digital systems simple.',
      readNote: 'Read note',
      emptyState: 'No notes published yet.',
      emptyTagState: 'No notes with this tag yet.',
      allTags: 'All',
      tagFilterLabel: 'Filter notes by tag',
      viewModeLabel: 'Notes layout view',
      viewList: 'List view',
      viewGrid: 'Grid view',
      modal: {
        close: 'Close note',
        takeawayLabel: 'In short',
        noBodyHint: 'Full entry text will appear here once added.',
        prevMedia: 'Previous photo or video',
        nextMedia: 'Next photo or video',
        mediaGalleryLabel: 'Note media gallery',
        expandPhoto: 'Open photo full screen',
        closeLightbox: 'Close full screen preview',
        videoBadge: 'Video',
        copyLink: 'Copy link',
        copied: 'Link copied',
        prev: 'Previous note',
        next: 'Next note',
        dialogLabel: 'Journal note',
      },
    },
    about: {
      sectionTitle: 'About & Contact',
      contactTitle: 'Get in touch',
      contactIntro:
        'Questions about availability, finishes, small-batch builds, or custom lighting—message on Telegram or write by email.',
      openTelegram: 'Telegram',
      copyEmail: 'Copy email',
      emailCopied: 'Email copied',
      sendEmail: 'Send email',
      openGithub: 'GitHub repository',
      responseNote: 'Direct studio contact · @Primallongboards',
      inquiryBannerLabel: 'Project inquiry',
      inquiryClear: 'Clear',
      inquirySubjectPrefix: 'Inquiry about',
      colophon: {
        domainLabel: 'Domain',
        focusLabel: 'Focus',
        contactLabel: 'Contact',
      },
    },
    footer: {
      copyright: '© 2026 PrimalWorkflow. All rights reserved.',
      telegram: 'Telegram',
      github: 'GitHub',
      email: 'Email',
      backToTop: 'Back to top',
      socialNavLabel: 'External links and contact',
    },
  },
  ru: {
    meta: {
      title: 'PrimalWorkflow — Рабочие процессы, свет и инструменты',
      description:
        'Независимая студия и заметки PrimalWorkflow: спокойные инструменты, световые исследования, точная оснастка и минималистичные статические сайты.',
    },
    nav: {
      tagline: 'Мастерская света',
      home: 'Главная',
      projects: 'Проекты',
      notes: 'Заметки',
      about: 'О себе / Контакты',
      openMenu: 'Открыть меню навигации',
      closeMenu: 'Закрыть меню навигации',
      switchToLight: 'Включить светлую тему',
      switchToDark: 'Включить тёмную тему',
      languageGroupLabel: 'Выбрать язык',
      primaryNavLabel: 'Основная навигация',
    },
    hero: {
      primaryCta: 'Смотреть проекты',
      secondaryCta: 'О себе и контакты',
    },
    home: {
      featuredProjectsTitle: 'Избранные проекты',
      featuredProjectsIntro:
        'Три актуальные работы и световых исследования из мастерской.',
      viewAllProjects: 'Все проекты',
      latestNotesTitle: 'Последние заметки',
      latestNotesIntro: 'Свежие записи из рабочего журнала.',
      viewAllNotes: 'Все заметки',
    },
    projects: {
      sectionTitle: 'Проекты',
      sectionIntro:
        'Прототипы оснастки, настольный свет и лёгкие программные утилиты, проверенные в ежедневной работе.',
      filterLabel: 'Фильтр проектов по категориям',
      filters: {
        all: 'Все',
        tools: 'Инструменты',
        light: 'Свет',
        experiments: 'Эксперименты',
      },
      openCase: 'Открыть описание проекта',
      emptyState: 'В этой категории пока нет проектов.',
      modal: {
        close: 'Закрыть окно проекта',
        overviewLabel: 'Описание',
        specsLabel: 'Характеристики',
        outcomeLabel: 'Итог',
        availabilityLabel: 'Наличие / цена',
        finishLabel: 'Отделка',
        inquireCta: 'Написать по проекту',
        inquireMessagePrefix: 'Привет! Интересует проект',
        inquireFinishLabel: 'Отделка',
        contactPageCta: 'Контакты',
        prevMedia: 'Предыдущее фото или видео',
        nextMedia: 'Следующее фото или видео',
        mediaGalleryLabel: 'Галерея фото и видео проекта',
        expandPhoto: 'Открыть фото во весь экран',
        closeLightbox: 'Закрыть полноэкранный просмотр',
        videoBadge: 'Видео',
        copyLink: 'Копировать ссылку',
        copied: 'Скопировано',
        prev: 'Предыдущий проект',
        next: 'Следующий проект',
        dialogLabel: 'Подробное описание проекта',
      },
    },
    notes: {
      sectionTitle: 'Заметки и журнал',
      sectionIntro:
        'Короткие наблюдения о создании инструментов, настройке настольного света и простоте цифровых систем.',
      readNote: 'Читать заметку',
      emptyState: 'Опубликованных заметок пока нет.',
      emptyTagState: 'С этим тегом пока нет заметок.',
      allTags: 'Все',
      tagFilterLabel: 'Фильтр заметок по тегам',
      viewModeLabel: 'Режим отображения заметок',
      viewList: 'Списком',
      viewGrid: 'Плиткой',
      modal: {
        close: 'Закрыть заметку',
        takeawayLabel: 'Короткий вывод',
        noBodyHint: 'Полный текст заметки появится здесь после публикации.',
        prevMedia: 'Предыдущее фото или видео',
        nextMedia: 'Следующее фото или видео',
        mediaGalleryLabel: 'Галерея фото и видео заметки',
        expandPhoto: 'Открыть фото во весь экран',
        closeLightbox: 'Закрыть полноэкранный просмотр',
        videoBadge: 'Видео',
        copyLink: 'Копировать ссылку',
        copied: 'Скопировано',
        prev: 'Предыдущая заметка',
        next: 'Следующая заметка',
        dialogLabel: 'Заметка журнала',
      },
    },
    about: {
      sectionTitle: 'О себе и контакты',
      contactTitle: 'Связаться',
      contactIntro:
        'По вопросам наличия, отделки, малых серий или изготовления под заказ — пишите в Telegram или на почту.',
      openTelegram: 'Telegram',
      copyEmail: 'Копировать email',
      emailCopied: 'Email скопирован',
      sendEmail: 'Написать письмо',
      openGithub: 'Репозиторий GitHub',
      responseNote: 'Прямая связь со студией · @Primallongboards',
      inquiryBannerLabel: 'Вопрос по проекту',
      inquiryClear: 'Сбросить',
      inquirySubjectPrefix: 'Вопрос по проекту',
      colophon: {
        domainLabel: 'Домен',
        focusLabel: 'Направления',
        contactLabel: 'Связь',
      },
    },
    footer: {
      copyright: '© 2026 PrimalWorkflow. Все права защищены.',
      telegram: 'Telegram',
      github: 'GitHub',
      email: 'Email',
      backToTop: 'Наверх',
      socialNavLabel: 'Внешние ссылки и контакты',
    },
  },
};
