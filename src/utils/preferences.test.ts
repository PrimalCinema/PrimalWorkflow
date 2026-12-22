import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  buildNoteItems,
  buildProjectFinishes,
  buildProjectGallery,
  buildProjectItems,
  buildSiteMeta,
  buildTelegramInquiryUrl,
  classifyMediaItem,
  formatAvailabilityLabel,
  resolveAvailabilityLabel,
  resolveMediaUrl,
  selectFeaturedProjects,
} from '../content/builders';
import type {
  NoteContentJson,
  ProjectContentJson,
  SiteContentJson,
} from '../content/types';
import { uiTranslations } from '../i18n/translations';
import {
  extractNoteTags,
  filterNotesByTag,
  filterProjects,
  findAdjacentIndex,
  formatHashForNote,
  formatHashForProject,
  formatHashForRoute,
  parseDeepLinkHash,
  parseHashState,
  resolveLanguage,
  resolveNotesViewMode,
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

test('resolveLanguage respects saved preference, detects Russian browser language on first visit, and falls back to en', () => {
  assert.equal(resolveLanguage('ru', ['en-US']), 'ru');
  assert.equal(resolveLanguage('en', ['ru-RU']), 'en');
  assert.equal(resolveLanguage(null, ['ru-RU', 'en-US']), 'ru');
  assert.equal(resolveLanguage(undefined, 'ru'), 'ru');
  assert.equal(resolveLanguage(null, ['en-US', 'ru-RU']), 'en');
  assert.equal(resolveLanguage(null, ['de-DE', 'fr-FR']), 'en');
  assert.equal(resolveLanguage('de'), 'en');
  assert.equal(resolveLanguage(null), 'en');
  assert.equal(resolveLanguage(undefined), 'en');
});

test('resolveTheme defaults to light and validates persisted values', () => {
  assert.equal(resolveTheme('light'), 'light');
  assert.equal(resolveTheme('dark'), 'dark');
  assert.equal(resolveTheme('system'), 'light');
  assert.equal(resolveTheme(null), 'light');
});

test('resolveNotesViewMode, extractNoteTags, and filterNotesByTag behave accurately', () => {
  assert.equal(resolveNotesViewMode('grid'), 'grid');
  assert.equal(resolveNotesViewMode('list'), 'list');
  assert.equal(resolveNotesViewMode('other'), 'list');
  assert.equal(resolveNotesViewMode(null), 'list');

  const sample = [
    { id: '1', tag: 'Свет' },
    { id: '2', tag: 'йоу' },
    { id: '3', tag: 'свет' },
    { id: '4', tag: '  ' },
  ];
  assert.deepEqual(extractNoteTags(sample), ['Свет', 'йоу']);
  assert.equal(filterNotesByTag(sample, 'all').length, 4);
  assert.deepEqual(
    filterNotesByTag(sample, 'Свет').map((n) => n.id),
    ['1', '3']
  );
  assert.deepEqual(
    filterNotesByTag(sample, 'йоу').map((n) => n.id),
    ['2']
  );
});

test('resolveMediaUrl converts root uploads paths to relative URLs for GitHub Pages', () => {
  assert.equal(resolveMediaUrl('/uploads/lumen-bar-01.jpg'), './uploads/lumen-bar-01.jpg');
  assert.equal(resolveMediaUrl('uploads/photo.webp'), './uploads/photo.webp');
  assert.equal(resolveMediaUrl('./uploads/photo.webp'), './uploads/photo.webp');
  assert.equal(resolveMediaUrl('https://cdn.example.com/a.jpg'), 'https://cdn.example.com/a.jpg');
  assert.equal(resolveMediaUrl(''), '');
  assert.equal(resolveMediaUrl(undefined), '');
});

test('parseHashState maps page routes and deep-link modals cleanly', () => {
  assert.deepEqual(parseHashState(''), { route: 'home', projectSlug: null, noteSlug: null });
  assert.deepEqual(parseHashState('#home'), { route: 'home', projectSlug: null, noteSlug: null });
  assert.deepEqual(parseHashState('#projects'), {
    route: 'projects',
    projectSlug: null,
    noteSlug: null,
  });
  assert.deepEqual(parseHashState('#notes'), { route: 'notes', projectSlug: null, noteSlug: null });
  assert.deepEqual(parseHashState('#about'), { route: 'about', projectSlug: null, noteSlug: null });
  assert.deepEqual(parseHashState('#contact'), { route: 'about', projectSlug: null, noteSlug: null });
  assert.deepEqual(parseHashState('#project-lumen-bar-01'), {
    route: 'projects',
    projectSlug: 'lumen-bar-01',
    noteSlug: null,
  });
  assert.deepEqual(parseHashState('#note-yo'), {
    route: 'notes',
    projectSlug: null,
    noteSlug: 'yo',
  });
  assert.equal(formatHashForRoute('projects'), '#projects');
  assert.equal(formatHashForRoute('home'), '#home');
});

test('buildProjectItems, selectFeaturedProjects, and formatAvailabilityLabel behave accurately', () => {
  const enItems = buildProjectItems(projectEntries, 'en', uiTranslations.en.projects.filters);
  const ruItems = buildProjectItems(projectEntries, 'ru', uiTranslations.ru.projects.filters);

  assert.equal(enItems.length, 6);
  assert.equal(enItems[0]?.slug, 'lumen-bar-01');
  assert.equal(enItems[0]?.availability, 'In stock');
  assert.equal(ruItems[0]?.availability, 'В наличии');
  assert.equal(enItems[0]?.finishes[0]?.availability, 'In stock');
  assert.equal(ruItems[0]?.finishes[1]?.availability, 'Под заказ');
  assert.equal(ruItems[0]?.finishes[2]?.availability, 'Нет в наличии');
  assert.equal(ruItems[2]?.availability, 'В процессе');
  assert.equal(enItems[5]?.availability, '');
  assert.equal(enItems[5]?.price, '');

  assert.equal(resolveAvailabilityLabel('in_progress', '', 'ru'), 'В процессе');
  assert.equal(resolveAvailabilityLabel('made_to_order', '', 'ru'), 'Под заказ');
  assert.equal(resolveAvailabilityLabel('in_stock', '', 'ru'), 'В наличии');
  assert.equal(resolveAvailabilityLabel('out_of_stock', '', 'ru'), 'Нет в наличии');
  assert.equal(resolveAvailabilityLabel(undefined, 'Legacy text', 'ru'), 'Legacy text');

  const featured = selectFeaturedProjects(enItems, 3);
  assert.equal(featured.length, 3);
  assert.deepEqual(
    featured.map((p) => p.slug),
    ['lumen-bar-01', 'index-jig', 'field-deck-audio']
  );

  assert.equal(formatAvailabilityLabel('In stock', '$160'), 'In stock · $160');
  assert.equal(formatAvailabilityLabel('Made to order', ''), 'Made to order');
  assert.equal(formatAvailabilityLabel('', '$95'), '$95');
  assert.equal(formatAvailabilityLabel('', ''), '');

  const lightProjects = filterProjects(enItems, 'light');
  assert.equal(lightProjects.length, 2);
});

test('buildNoteItems handles single-language CMS notes safely without crashing', () => {
  const enNotes = buildNoteItems(noteEntries, 'en');
  const ruNotes = buildNoteItems(noteEntries, 'ru');

  assert.equal(enNotes.length, ruNotes.length);
  assert.ok(enNotes.length >= 4);

  const yoEn = enNotes.find((n) => n.slug === 'yo');
  const yoRu = ruNotes.find((n) => n.slug === 'yo');
  if (yoEn && yoRu) {
    assert.equal(yoEn.title, 'Привет Перцы');
    assert.ok(Array.isArray(yoEn.paragraphs));
    assert.equal(yoRu.title, 'Привет Перцы');
    assert.ok(yoEn.imageUrl === '' || yoEn.imageUrl.startsWith('./uploads/'));
  }

  const amberNote = ruNotes.find((n) => n.slug === 'designing-with-warm-amber-light');
  assert.ok(amberNote);
  assert.equal(amberNote.imageUrl, './uploads/lumen-bar-01.jpg');
  assert.equal(amberNote.gallery.length, 2);

  // Newest-first check
  for (let i = 1; i < enNotes.length; i++) {
    assert.ok(enNotes[i - 1]!.date >= enNotes[i]!.date);
  }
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

test('classifyMediaItem detects images, direct videos, YouTube, and Vimeo URLs', () => {
  assert.deepEqual(classifyMediaItem('/uploads/lumen-bar-01.jpg'), {
    kind: 'image',
    url: './uploads/lumen-bar-01.jpg',
  });
  assert.deepEqual(classifyMediaItem('/uploads/demo.mp4'), {
    kind: 'video',
    url: './uploads/demo.mp4',
  });
  assert.deepEqual(classifyMediaItem('https://cdn.example.com/clip.webm?v=1'), {
    kind: 'video',
    url: 'https://cdn.example.com/clip.webm?v=1',
  });
  assert.deepEqual(classifyMediaItem('https://youtu.be/dQw4w9WgXcQ'), {
    kind: 'embed',
    url: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0',
  });
  assert.deepEqual(
    classifyMediaItem('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=5s'),
    {
      kind: 'embed',
      url: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0',
    }
  );
  assert.deepEqual(classifyMediaItem('https://vimeo.com/123456789'), {
    kind: 'embed',
    url: 'https://player.vimeo.com/video/123456789',
  });
  assert.equal(classifyMediaItem('   '), null);
});

test('buildProjectGallery, buildProjectFinishes, and buildTelegramInquiryUrl work accurately', () => {
  const galleryRu = buildProjectGallery(
    {
      slug: 'sample',
      image: '/uploads/lumen-bar-01.jpg',
      gallery: [
        { src: '/uploads/lumen-bar-01.jpg', captionRu: 'Дубль' },
        { src: '/uploads/hero-studio-desk.jpg', captionRu: 'Общий план', captionEn: 'Wide shot' },
        { url: 'https://youtu.be/dQw4w9WgXcQ', captionRu: 'Обзор', captionEn: 'Walkthrough' },
      ],
    },
    'ru',
    'Sample',
    'Cover'
  );
  assert.equal(galleryRu.length, 3);
  assert.equal(galleryRu[0]?.kind, 'image');
  assert.equal(galleryRu[1]?.caption, 'Общий план');
  assert.equal(galleryRu[2]?.kind, 'embed');

  const finishes = buildProjectFinishes(
    [
      {
        id: 'bronze',
        color: '#5f4935',
        labelEn: 'Dark bronze',
        labelRu: 'Тёмная бронза',
        priceRu: '25 000 ₽',
        image: '/uploads/caustic-bench.jpg',
      },
      {
        id: 'invalid-color',
        color: 'not-a-hex',
        labelRu: 'Без цвета',
      },
    ],
    'ru'
  );
  assert.equal(finishes.length, 2);
  assert.equal(finishes[0]?.label, 'Тёмная бронза');
  assert.equal(finishes[0]?.price, '25 000 ₽');
  assert.equal(finishes[0]?.imageUrl, './uploads/caustic-bench.jpg');
  assert.equal(finishes[1]?.color, '#52525b');

  assert.equal(
    buildTelegramInquiryUrl('@Primallongboards'),
    'https://t.me/Primallongboards'
  );
  assert.equal(
    buildTelegramInquiryUrl('https://t.me/Primallongboards', 'Привет! Lumen Bar 01'),
    'https://t.me/Primallongboards?text=%D0%9F%D1%80%D0%B8%D0%B2%D0%B5%D1%82!%20Lumen%20Bar%2001'
  );
});

test('site uses dark atmospheric hero photo and all referenced public/uploads assets exist', () => {
  const enSite = buildSiteMeta(siteJson, 'en');
  const ruSite = buildSiteMeta(siteJson, 'ru');

  assert.equal(enSite.domain, 'primalworkflow.com');
  assert.equal(enSite.telegramUrl, 'https://t.me/Primallongboards');
  assert.equal(enSite.telegramHandle, '@Primallongboards');
  assert.equal(enSite.heroImage, './uploads/hero-studio-desk.jpg');
  assert.equal(enSite.principles.length, ruSite.principles.length);
  assert.ok(
    fs.existsSync(path.resolve(process.cwd(), 'public', enSite.heroImage.replace(/^\.\//, '')))
  );

  for (const project of projectEntries) {
    if (project.image) {
      const rel = resolveMediaUrl(project.image).replace(/^\.\//, '');
      assert.ok(
        fs.existsSync(path.resolve(process.cwd(), 'public', rel)),
        `Missing image asset for ${project.slug}: public/${rel}`
      );
    }
    for (const item of project.gallery ?? []) {
      const candidate = item.src || item.file || '';
      if (candidate.startsWith('/uploads/') || candidate.startsWith('./uploads/')) {
        const rel = resolveMediaUrl(candidate).replace(/^\.\//, '');
        assert.ok(
          fs.existsSync(path.resolve(process.cwd(), 'public', rel)),
          `Missing gallery asset for ${project.slug}: public/${rel}`
        );
      }
    }
    for (const finish of project.finishes ?? []) {
      if (finish.image?.startsWith('/uploads/') || finish.image?.startsWith('./uploads/')) {
        const rel = resolveMediaUrl(finish.image).replace(/^\.\//, '');
        assert.ok(
          fs.existsSync(path.resolve(process.cwd(), 'public', rel)),
          `Missing finish image for ${project.slug}: public/${rel}`
        );
      }
    }
  }

  for (const note of noteEntries) {
    if (note.image) {
      const rel = resolveMediaUrl(note.image).replace(/^\.\//, '');
      assert.ok(
        fs.existsSync(path.resolve(process.cwd(), 'public', rel)),
        `Missing note cover image for ${note.slug}: public/${rel}`
      );
    }
    for (const item of note.gallery ?? []) {
      const candidate = item.src || item.file || '';
      if (candidate.startsWith('/uploads/') || candidate.startsWith('./uploads/')) {
        const rel = resolveMediaUrl(candidate).replace(/^\.\//, '');
        assert.ok(
          fs.existsSync(path.resolve(process.cwd(), 'public', rel)),
          `Missing note gallery image for ${note.slug}: public/${rel}`
        );
      }
    }
  }
});
