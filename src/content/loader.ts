import siteJson from '../../content/site.json';
import {
  buildNoteItems,
  buildProjectItems,
  buildSiteMeta,
  selectFeaturedProjects,
} from './builders';
import type {
  Language,
  NoteContentJson,
  ProjectContentJson,
  SiteContentJson,
} from './types';
import { uiTranslations, type TranslationDictionary } from '../i18n/translations';

const projectModules = import.meta.glob<{ default: ProjectContentJson }>(
  '../../content/projects/*.json',
  { eager: true }
);

const noteModules = import.meta.glob<{ default: NoteContentJson }>(
  '../../content/notes/*.json',
  { eager: true }
);

const siteData = siteJson as SiteContentJson;
const projectEntries = Object.values(projectModules).map((mod) => mod.default);
const noteEntries = Object.values(noteModules).map((mod) => mod.default);

export function getDictionary(language: Language): TranslationDictionary {
  const ui = uiTranslations[language];
  const site = buildSiteMeta(siteData, language);
  const allProjects = buildProjectItems(projectEntries, language, ui.projects.filters);
  const allNotes = buildNoteItems(noteEntries, language);

  return {
    meta: ui.meta,
    nav: ui.nav,
    hero: {
      kicker: site.heroKicker,
      headline: site.heroHeadline,
      subtitle: site.heroSubtitle,
      primaryCta: ui.hero.primaryCta,
      secondaryCta: ui.hero.secondaryCta,
      imageUrl: site.heroImage,
      imageAlt: site.heroImageAlt,
      imageCaption: site.heroImageCaption,
    },
    home: ui.home,
    projects: {
      ...ui.projects,
      items: allProjects,
      featuredItems: selectFeaturedProjects(allProjects, 3),
    },
    notes: {
      ...ui.notes,
      items: allNotes,
      latestItems: allNotes.slice(0, 3),
    },
    about: {
      ...ui.about,
      lead: site.aboutLead,
      body: site.aboutBody,
      principles: site.principles,
      telegramUrl: site.telegramUrl,
      telegramHandle: site.telegramHandle,
      githubUrl: site.githubUrl,
      colophon: {
        domainLabel: ui.about.colophon.domainLabel,
        domain: site.domain,
        focusLabel: ui.about.colophon.focusLabel,
        focusValue: site.focusValue,
        contactLabel: ui.about.colophon.contactLabel,
        email: site.email,
      },
    },
    footer: {
      ...ui.footer,
      telegramUrl: site.telegramUrl,
      githubUrl: site.githubUrl,
      emailAddress: site.email,
    },
  };
}
