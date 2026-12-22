import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { NoteItem, TranslationDictionary } from '../i18n/translations';
import { SafeImage } from './SafeImage';

interface NotesSectionProps {
  t: TranslationDictionary['notes'];
  onSelectNote: (note: NoteItem) => void;
}

export const NotesSection: React.FC<NotesSectionProps> = ({
  t,
  onSelectNote,
}) => {
  return (
    <section
      id="notes"
      className="pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-xl space-y-3">
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t.sectionTitle}
          </h1>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            {t.sectionIntro}
          </p>
        </div>

        {t.items.length === 0 ? (
          <div className="mt-12 rounded-lg border border-line bg-surface p-10 text-center text-sm text-muted">
            {t.emptyState}
          </div>
        ) : (
          <ul className="mt-12 divide-y divide-line border-y border-line">
            {t.items.map((note) => {
              const metaLine = [note.tag, note.readTime]
                .filter(Boolean)
                .join(' · ');
              return (
                <li key={note.id}>
                  <button
                    type="button"
                    onClick={() => onSelectNote(note)}
                    aria-label={`${t.readNote}: ${note.title}`}
                    className="group grid w-full grid-cols-1 gap-4 py-6 text-left transition-colors duration-150 hover:bg-surface/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:px-3 md:grid-cols-12 md:items-center md:gap-6"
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
                      <div className="font-mono text-xs tabular-nums text-subtle md:col-span-3">
                        <time dateTime={note.date}>{note.date}</time>
                      </div>
                    )}

                    <div className="space-y-1.5 md:col-span-7">
                      {note.imageUrl && (
                        <div className="font-mono text-[11px] tabular-nums text-subtle">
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

                      <h2 className="text-base font-semibold tracking-tight text-ink transition-colors duration-150 group-hover:text-accent sm:text-lg">
                        {note.title}
                      </h2>
                      {note.excerpt && (
                        <p className="max-w-[60ch] text-sm leading-relaxed text-muted">
                          {note.excerpt}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-4 font-mono text-[11px] text-subtle md:col-span-2 md:justify-end">
                      {!note.imageUrl && metaLine && (
                        <span className="whitespace-nowrap">{metaLine}</span>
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
