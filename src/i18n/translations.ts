export type { Language, ProjectCategory } from '../content/types';
import type { Language, PrincipleJson, ProjectCategory } from '../content/types';

export interface ProjectItem {
  id: string;
  slug: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  title: string;
  summary: string;
  role: string;
  status: string;
  imageUrl: string;
  imageAlt: string;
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
  paragraphs: string[];
  keyTakeaway: string;
}

export interface UiTranslations {
  meta: {
    title: string;
    description: string;
  };
  nav: {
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
      roleLabel: string;
      yearLabel: string;
      statusLabel: string;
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
    modal: {
      close: string;
      takeawayLabel: string;
      copyLink: string;
      copied: string;
      prev: string;
      next: string;
      dialogLabel: string;
    };
  };
  about: {
    sectionTitle: string;
    colophon: {
      domainLabel: string;
      focusLabel: string;
      contactLabel: string;
    };
  };
  footer: {
    copyright: string;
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
  projects: UiTranslations['projects'] & {
    items: ProjectItem[];
  };
  notes: UiTranslations['notes'] & {
    items: NoteItem[];
  };
  about: {
    sectionTitle: string;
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
  };
  footer: UiTranslations['footer'] & {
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
      home: 'Home',
      projects: 'Projects',
      notes: 'Notes',
      about: 'About',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchToLight: 'Switch to light theme',
      switchToDark: 'Switch to dark theme',
      languageGroupLabel: 'Select language',
      primaryNavLabel: 'Primary navigation',
    },
    hero: {
      primaryCta: 'View Projects',
      secondaryCta: 'About',
    },
    projects: {
      sectionTitle: 'Selected Projects',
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
        roleLabel: 'Role',
        yearLabel: 'Year',
        statusLabel: 'Status',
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
      modal: {
        close: 'Close note',
        takeawayLabel: 'In short',
        copyLink: 'Copy link',
        copied: 'Link copied',
        prev: 'Previous note',
        next: 'Next note',
        dialogLabel: 'Journal note',
      },
    },
    about: {
      sectionTitle: 'About PrimalWorkflow',
      colophon: {
        domainLabel: 'Domain',
        focusLabel: 'Focus',
        contactLabel: 'Contact',
      },
    },
    footer: {
      copyright: '© 2026 PrimalWorkflow. All rights reserved.',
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
      home: 'Главная',
      projects: 'Проекты',
      notes: 'Заметки',
      about: 'О проекте',
      openMenu: 'Открыть меню навигации',
      closeMenu: 'Закрыть меню навигации',
      switchToLight: 'Включить светлую тему',
      switchToDark: 'Включить тёмную тему',
      languageGroupLabel: 'Выбрать язык',
      primaryNavLabel: 'Основная навигация',
    },
    hero: {
      primaryCta: 'Смотреть проекты',
      secondaryCta: 'О проекте',
    },
    projects: {
      sectionTitle: 'Избранные проекты',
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
        roleLabel: 'Роль',
        yearLabel: 'Год',
        statusLabel: 'Статус',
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
      modal: {
        close: 'Закрыть заметку',
        takeawayLabel: 'Короткий вывод',
        copyLink: 'Копировать ссылку',
        copied: 'Скопировано',
        prev: 'Предыдущая заметка',
        next: 'Следующая заметка',
        dialogLabel: 'Заметка журнала',
      },
    },
    about: {
      sectionTitle: 'О PrimalWorkflow',
      colophon: {
        domainLabel: 'Домен',
        focusLabel: 'Направления',
        contactLabel: 'Связь',
      },
    },
    footer: {
      copyright: '© 2026 PrimalWorkflow. Все права защищены.',
      github: 'GitHub',
      email: 'Email',
      backToTop: 'Наверх',
      socialNavLabel: 'Внешние ссылки и контакты',
    },
  },
};
