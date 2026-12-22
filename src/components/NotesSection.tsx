import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { NoteItem, TranslationDictionary } from '../i18n/translations';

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
      className="scroll-mt-16 border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-xl space-y-3">
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {t.sectionTitle}
          </h2>
          <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
            {t.sectionIntro}
          </p>
        </div>

        <ul className="mt-12 divide-y divide-line border-y border-line">
          {t.items.map((note) => (
            <li key={note.id}>
              <button
                type="button"
                onClick={() => onSelectNote(note)}
                aria-label={`${t.readNote}: ${note.title}`}
                className="group grid w-full grid-cols-1 gap-3 py-7 text-left transition-colors duration-150 hover:bg-surface/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:px-3 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="font-mono text-xs tabular-nums text-subtle md:col-span-2">
                  <time dateTime={note.date}>{note.date}</time>
                </div>

                <div className="space-y-1.5 md:col-span-7">
                  <h3 className="text-base font-semibold tracking-tight text-ink transition-colors duration-150 group-hover:text-accent sm:text-lg">
                    {note.title}
                  </h3>
                  <p className="max-w-[62ch] text-sm leading-relaxed text-muted">
                    {note.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 font-mono text-[11px] text-subtle md:col-span-3 md:justify-end">
                  <span className="whitespace-nowrap">
                    {note.tag}
                    <span aria-hidden="true" className="mx-1.5 opacity-50">
                      ·
                    </span>
                    {note.readTime}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    strokeWidth={1.75}
                  />
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
