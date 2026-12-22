import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type {
  ProjectCategory,
  ProjectItem,
  TranslationDictionary,
} from '../i18n/translations';
import { filterProjects } from '../utils/preferences';
import { SafeImage } from './SafeImage';
import { WorkflowSchematic } from './WorkflowSchematic';

interface ProjectsSectionProps {
  t: TranslationDictionary['projects'];
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['all', 'tools', 'light', 'experiments'];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  t,
  activeCategory,
  onCategoryChange,
  onSelectProject,
}) => {
  const visibleProjects = filterProjects(t.items, activeCategory);

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-3">
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {t.sectionTitle}
            </h2>
            <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
              {t.sectionIntro}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.filterLabel}
            className="flex flex-wrap items-center gap-1 rounded-md border border-line bg-surface p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category)}
                  className={`min-h-9 shrink-0 whitespace-nowrap rounded px-3 py-1.5 font-mono text-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-surface ${
                    isActive
                      ? 'bg-canvas font-medium text-ink shadow-xs'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {t.filters[category]}
                </button>
              );
            })}
          </div>
        </div>

        {visibleProjects.length === 0 ? (
          <div className="mt-12 rounded-lg border border-line bg-surface p-10 text-center text-sm text-muted">
            {t.emptyState}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <article key={project.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`${t.openCase}: ${project.title}`}
                  className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-line bg-surface">
                    {project.imageUrl ? (
                      <SafeImage
                        src={project.imageUrl}
                        alt={project.imageAlt}
                        fallbackTitle={project.title}
                        className="h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    ) : (
                      <WorkflowSchematic title={project.imageAlt} compact />
                    )}
                  </div>

                  <div className="mt-4 flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-4 font-mono text-[11px] tabular-nums text-subtle">
                      <span>
                        {project.categoryLabel}
                        <span aria-hidden="true" className="mx-1.5 opacity-50">
                          ·
                        </span>
                        {project.year}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 opacity-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100"
                        strokeWidth={1.75}
                      />
                    </div>

                    <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink transition-colors duration-150 group-hover:text-accent">
                      {project.title}
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {project.summary}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
