import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type {
  NoteItem,
  PageRoute,
  ProjectItem,
  TranslationDictionary,
} from '../i18n/translations';
import { Hero } from './Hero';
import { ProjectCard } from './ProjectCard';
import { SafeImage } from './SafeImage';

interface HomePageProps {
  dict: TranslationDictionary;
  onNavigate: (route: PageRoute) => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectNote: (note: NoteItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  dict,
  onNavigate,
  onSelectProject,
  onSelectNote,
}) => {
  return (
    <>
      <Hero t={dict.hero} onNavigate={onNavigate} />

      {/* 3 featured projects preview */}
      <section className="border-t border-line py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl space-y-2.5">
              <h2 className="text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {dict.home.featuredProjectsTitle}
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
                {dict.home.featuredProjectsIntro}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="group inline-flex min-h-10 shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-md border border-line-strong px-4 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:self-auto"
            >
              <span>{dict.home.viewAllProjects}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {dict.projects.featuredItems.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                openCaseLabel={dict.projects.openCase}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3 latest notes preview */}
      <section className="border-t border-line py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl space-y-2.5">
              <h2 className="text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {dict.home.latestNotesTitle}
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
                {dict.home.latestNotesIntro}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('notes')}
              className="group inline-flex min-h-10 shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-md border border-line-strong px-4 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:self-auto"
            >
              <span>{dict.home.viewAllNotes}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </button>
          </div>

          <ul className="mt-12 divide-y divide-line border-y border-line">
            {dict.notes.latestItems.map((note) => {
              const metaLine = [note.tag, note.readTime]
                .filter(Boolean)
                .join(' · ');
              return (
                <li key={note.id}>
                  <button
                    type="button"
                    onClick={() => onSelectNote(note)}
                    aria-label={`${dict.notes.readNote}: ${note.title}`}
                    className="group grid w-full grid-cols-1 gap-4 py-6 text-left transition-colors duration-150 hover:bg-surface/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:px-3 md:grid-cols-12 md:items-start md:gap-6"
                  >
                    {note.imageUrl ? (
                      <div className="aspect-[4/3] w-full max-w-[200px] overflow-hidden rounded-md border border-line bg-surface md:col-span-3 md:max-w-none">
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
                      <h3 className="text-base font-semibold leading-snug tracking-tight text-ink transition-colors duration-150 group-hover:text-accent sm:text-lg">
                        {note.title}
                      </h3>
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
        </div>
      </section>
    </>
  );
};
