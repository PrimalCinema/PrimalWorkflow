import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import type { NoteItem, TranslationDictionary } from '../i18n/translations';
import {
  STORAGE_KEYS,
  extractNoteTags,
  filterNotesByTag,
  resolveNotesViewMode,
  type NotesViewMode,
} from '../utils/preferences';
import { SafeImage } from './SafeImage';

interface NotesSectionProps {
  t: TranslationDictionary['notes'];
  onSelectNote: (note: NoteItem) => void;
}

function readStoredNotesView(): NotesViewMode {
  if (typeof window === 'undefined') {
    return 'list';
  }
  try {
    return resolveNotesViewMode(
      window.localStorage.getItem(STORAGE_KEYS.notesView)
    );
  } catch {
    return 'list';
  }
}

export const NotesSection: React.FC<NotesSectionProps> = ({
  t,
  onSelectNote,
}) => {
  const [activeTag, setActiveTag] = useState<string>('all');
  const [viewMode, setViewMode] = useState<NotesViewMode>(readStoredNotesView);

  const availableTags = useMemo(() => extractNoteTags(t.items), [t.items]);

  // Reset selected tag if switching language removes it from the list
  useEffect(() => {
    if (activeTag === 'all') {
      return;
    }
    const stillExists = availableTags.some(
      (tag) => tag.toLowerCase() === activeTag.toLowerCase()
    );
    if (!stillExists) {
      setActiveTag('all');
    }
  }, [availableTags, activeTag]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.notesView, viewMode);
    } catch {
      // Ignore storage errors
    }
  }, [viewMode]);

  const visibleNotes = useMemo(
    () => filterNotesByTag(t.items, activeTag),
    [t.items, activeTag]
  );

  return (
    <section
      id="notes"
      className="pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-line pb-8">
          <div className="max-w-xl space-y-3">
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {t.sectionTitle}
            </h1>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {t.sectionIntro}
            </p>
          </div>

          {t.items.length > 0 && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {availableTags.length >= 2 ? (
                <div
                  role="tablist"
                  aria-label={t.tagFilterLabel}
                  className="flex flex-wrap items-center gap-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTag === 'all'}
                    onClick={() => setActiveTag('all')}
                    className={`min-h-8 shrink-0 whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-canvas ${
                      activeTag === 'all'
                        ? 'bg-surface text-ink'
                        : 'text-subtle hover:bg-surface/60 hover:text-ink'
                    }`}
                  >
                    {t.allTags}
                  </button>
                  {availableTags.map((tag) => {
                    const isActive =
                      activeTag.toLowerCase() === tag.toLowerCase();
                    return (
                      <button
                        key={tag}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTag(tag)}
                        className={`min-h-8 shrink-0 whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-canvas ${
                          isActive
                            ? 'bg-surface text-ink'
                            : 'text-subtle hover:bg-surface/60 hover:text-ink'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div />
              )}

              <div
                role="group"
                aria-label={t.viewModeLabel}
                className="inline-flex shrink-0 items-center gap-1 self-start rounded-md border border-line bg-surface p-0.5 sm:self-auto"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-pressed={viewMode === 'list'}
                  aria-label={t.viewList}
                  title={t.viewList}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-surface ${
                    viewMode === 'list'
                      ? 'bg-canvas text-ink shadow-xs'
                      : 'text-subtle hover:text-ink'
                  }`}
                >
                  <List className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  aria-label={t.viewGrid}
                  title={t.viewGrid}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-surface ${
                    viewMode === 'grid'
                      ? 'bg-canvas text-ink shadow-xs'
                      : 'text-subtle hover:text-ink'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          )}
        </div>

        {t.items.length === 0 ? (
          <div className="mt-12 rounded-lg border border-line bg-surface p-10 text-center text-sm text-muted">
            {t.emptyState}
          </div>
        ) : visibleNotes.length === 0 ? (
          <div className="mt-12 rounded-lg border border-line bg-surface p-10 text-center text-sm text-muted">
            {t.emptyTagState}
          </div>
        ) : viewMode === 'grid' ? (
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {visibleNotes.map((note) => {
              const metaLine = [note.tag, note.readTime]
                .filter(Boolean)
                .join(' · ');
              return (
                <article key={note.id} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => onSelectNote(note)}
                    aria-label={`${t.readNote}: ${note.title}`}
                    className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-line bg-surface">
                      {note.imageUrl ? (
                        <SafeImage
                          src={note.imageUrl}
                          alt={note.imageAlt}
                          fallbackTitle={note.title}
                          className="h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center px-6 text-center text-xs text-subtle">
                          <time dateTime={note.date}>{note.date}</time>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <h2 className="text-base font-semibold leading-snug tracking-tight text-ink transition-colors duration-150 group-hover:text-accent sm:text-lg">
                          {note.title}
                        </h2>
                        <ArrowUpRight
                          className="mt-1 h-4 w-4 shrink-0 text-subtle transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                          strokeWidth={1.75}
                        />
                      </div>

                      <div className="mt-1.5 text-xs tabular-nums text-subtle">
                        <time dateTime={note.date}>{note.date}</time>
                        {metaLine && (
                          <>
                            <span
                              aria-hidden="true"
                              className="mx-1.5 opacity-50"
                            >
                              ·
                            </span>
                            <span>{metaLine}</span>
                          </>
                        )}
                      </div>

                      {note.excerpt && (
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {note.excerpt}
                        </p>
                      )}
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        ) : (
          <ul className="divide-y divide-line border-b border-line">
            {visibleNotes.map((note) => {
              const metaLine = [note.tag, note.readTime]
                .filter(Boolean)
                .join(' · ');
              return (
                <li key={note.id}>
                  <button
                    type="button"
                    onClick={() => onSelectNote(note)}
                    aria-label={`${t.readNote}: ${note.title}`}
                    className="group grid w-full grid-cols-1 gap-4 py-6 text-left transition-colors duration-150 hover:bg-surface/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:px-3 md:grid-cols-12 md:items-start md:gap-6"
                  >
                    {note.imageUrl ? (
                      <div className="aspect-[4/3] w-full max-w-[220px] overflow-hidden rounded-md border border-line bg-surface md:col-span-3 md:max-w-none">
                        <SafeImage
                          src={note.imageUrl}
                          alt={note.imageAlt}
                          fallbackTitle={note.title}
                          className="h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : (
                      <div className="text-xs tabular-nums text-subtle md:col-span-3 md:pt-0.5">
                        <time dateTime={note.date}>{note.date}</time>
                      </div>
                    )}

                    <div className="flex flex-col md:col-span-8">
                      <h2 className="text-base font-semibold leading-snug tracking-tight text-ink transition-colors duration-150 group-hover:text-accent sm:text-lg">
                        {note.title}
                      </h2>
                      {note.imageUrl && (
                        <div className="mt-1 text-xs tabular-nums text-subtle">
                          <time dateTime={note.date}>{note.date}</time>
                          {metaLine && (
                            <>
                              <span
                                aria-hidden="true"
                                className="mx-1.5 opacity-50"
                              >
                                ·
                              </span>
                              <span>{metaLine}</span>
                            </>
                          )}
                        </div>
                      )}
                      {note.excerpt && (
                        <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted">
                          {note.excerpt}
                        </p>
                      )}
                    </div>

                    <div className="flex items-start justify-between gap-4 text-xs text-subtle md:col-span-1 md:justify-end md:pt-0.5">
                      {!note.imageUrl && metaLine && (
                        <span className="whitespace-nowrap md:hidden">
                          {metaLine}
                        </span>
                      )}
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        strokeWidth={1.75}
                      />
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
};
