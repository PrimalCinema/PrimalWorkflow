import React from 'react';
import type {
  ProjectCategory,
  ProjectItem,
  TranslationDictionary,
} from '../i18n/translations';
import { filterProjects } from '../utils/preferences';
import { ProjectCard } from './ProjectCard';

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
      className="pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-line pb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-3">
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {t.sectionTitle}
            </h1>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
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
              <ProjectCard
                key={project.id}
                project={project}
                openCaseLabel={t.openCase}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
