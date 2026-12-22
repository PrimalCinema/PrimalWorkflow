import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  buildNoteItems,
  buildProjectItems,
  buildSiteMeta,
  resolveMediaUrl,
} from '../content/builders';
import type {
  NoteContentJson,
  ProjectContentJson,
  SiteContentJson,
} from '../content/types';
import { uiTranslations } from '../i18n/translations';
import {
  filterProjects,
  findAdjacentIndex,
  formatHashForNote,
  formatHashForProject,
  parseDeepLinkHash,
  resolveLanguage,
  resolveTheme,
} from './preferences';

function readJsonDir<T>(dirRelative: string): T[] {
  const fullDir = path.resolve(process.cwd(), dirRelative);
  return fs
    .readdirSync(fullDir)
    .filter((name) => name.endsWith('.json'))
    .sort()
    .map((name) => JSON.parse(fs.readFileSync(path.join(fullDir, name), 'utf8')) as T);
}

const siteJson = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'content/site.json'), 'utf8')
) as SiteContentJson;
const projectEntries = readJsonDir<ProjectContentJson>('content/projects');
const noteEntries = readJsonDir<NoteContentJson>('content/notes');

test('resolveLanguage defaults to en and validates persisted values', () => {
  assert.equal(resolveLanguage('ru'), 'ru');
  assert.equal(resolveLanguage('en'), 'en');
  assert.equal(resolveLanguage('de'), 'en');
  assert.equal(resolveLanguage(null), 'en');
  assert.equal(resolveLanguage(undefined), 'en');
});

test('resolveTheme defaults to dark and validates persisted values', () => {
  assert.equal(resolveTheme('light'), 'light');
  assert.equal(resolveTheme('dark'), 'dark');
  assert.equal(resolveTheme('system'), 'dark');
  assert.equal(resolveTheme(null), 'dark');
});

test('resolveMediaUrl converts root uploads paths to relative URLs for GitHub Pages', () => {
  assert.equal(resolveMediaUrl('/uploads/lumen-bar-01.jpg'), './uploads/lumen-bar-01.jpg');
  assert.equal(resolveMediaUrl('uploads/photo.webp'), './uploads/photo.webp');
  assert.equal(resolveMediaUrl('./uploads/photo.webp'), './uploads/photo.webp');
  assert.equal(resolveMediaUrl('https://cdn.example.com/a.jpg'), 'https://cdn.example.com/a.jpg');
  assert.equal(resolveMediaUrl(''), '');
  assert.equal(resolveMediaUrl(undefined), '');
});

test('buildProjectItems sorts by order and maps localized categories', () => {
  const enItems = buildProjectItems(projectEntries, 'en', uiTranslations.en.projects.filters);
  const ruItems = buildProjectItems(projectEntries, 'ru', uiTranslations.ru.projects.filters);

  assert.equal(enItems.length, 6);
  assert.equal(enItems[0]?.slug, 'lumen-bar-01');
  assert.equal(enItems[0]?.categoryLabel, 'Light');
  assert.equal(ruItems[0]?.categoryLabel, 'Свет');
  assert.equal(enItems[5]?.slug, 'quiet-publishing-pipeline');
  assert.equal(enItems[5]?.imageUrl, '');

  const lightProjects = filterProjects(enItems, 'light');
  assert.equal(lightProjects.length, 2);
  assert.ok(lightProjects.every((item) => item.category === 'light'));
});

test('buildNoteItems filters drafts and sorts newest first', () => {
  const sample: NoteContentJson[] = [
    ...noteEntries,
    {
      slug: 'draft-entry',
      date: '2027-01-01',
      published: false,
      en: {
        title: 'Draft',
        tag: 'Draft',
        readTime: '1 min',
        excerpt: 'Hidden draft',
        paragraphs: ['A', 'B'],
        keyTakeaway: 'C',
      },
      ru: {
        title: 'Черновик',
        tag: 'Черновик',
        readTime: '1 мин',
        excerpt: 'Скрытый черновик',
        paragraphs: ['А', 'Б'],
        keyTakeaway: 'В',
      },
    },
  ];

  const built = buildNoteItems(sample, 'en');
  assert.equal(built.length, noteEntries.length);
  assert.ok(built.every((n) => n.slug !== 'draft-entry'));
  assert.equal(built[0]?.date, '2026-11-18');
  assert.equal(built[built.length - 1]?.date, '2026-07-09');
});

test('findAdjacentIndex and deep link hash helpers work cleanly', () => {
  assert.equal(findAdjacentIndex(0, 4, -1), 3);
  assert.equal(findAdjacentIndex(3, 4, 1), 0);
  assert.equal(findAdjacentIndex(0, 0, 1), -1);

  assert.deepEqual(parseDeepLinkHash(formatHashForProject('lumen-bar-01')), {
    type: 'project',
    slug: 'lumen-bar-01',
  });
  assert.deepEqual(parseDeepLinkHash(formatHashForNote('case-for-static-bilingual-sites')), {
    type: 'note',
    slug: 'case-for-static-bilingual-sites',
  });
  assert.equal(parseDeepLinkHash('#projects'), null);
});

test('all CMS JSON files exist with valid media assets and EN/RU parity', () => {
  const enSite = buildSiteMeta(siteJson, 'en');
  const ruSite = buildSiteMeta(siteJson, 'ru');

  assert.equal(enSite.domain, 'primalworkflow.com');
  assert.equal(enSite.principles.length, ruSite.principles.length);
  assert.equal(uiTranslations.en.footer.copyright, '© 2026 PrimalWorkflow. All rights reserved.');
  assert.equal(uiTranslations.ru.footer.copyright, '© 2026 PrimalWorkflow. Все права защищены.');

  // Verify hero image exists on disk under public/
  assert.ok(
    fs.existsSync(path.resolve(process.cwd(), 'public', enSite.heroImage.replace(/^\.\//, '')))
  );

  // Verify project slugs unique & referenced images exist under public/
  assert.equal(new Set(projectEntries.map((p) => p.slug)).size, projectEntries.length);
  for (const project of projectEntries) {
    assert.ok(project.en.title.trim().length > 0);
    assert.ok(project.ru.title.trim().length > 0);
    assert.ok(project.en.paragraphs.length >= 2);
    assert.ok(project.ru.paragraphs.length >= 2);
    if (project.image) {
      const rel = resolveMediaUrl(project.image).replace(/^\.\//, '');
      assert.ok(
        fs.existsSync(path.resolve(process.cwd(), 'public', rel)),
        `Missing image asset for ${project.slug}: public/${rel}`
      );
    }
  }

  // Verify note slugs unique & localized
  assert.equal(new Set(noteEntries.map((n) => n.slug)).size, noteEntries.length);
  for (const note of noteEntries) {
    assert.ok(note.en.title.trim().length > 0);
    assert.ok(note.ru.title.trim().length > 0);
    assert.ok(note.en.paragraphs.length >= 2);
    assert.ok(note.ru.paragraphs.length >= 2);
  }
});
