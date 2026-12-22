import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../i18n/translations';
import { SafeImage } from './SafeImage';
import { WorkflowSchematic } from './WorkflowSchematic';

interface ProjectCardProps {
  project: ProjectItem;
  openCaseLabel: string;
  onSelect: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  openCaseLabel,
  onSelect,
}) => {
  const hasOverlay = Boolean(project.availability || project.price);
  const statusColorClass =
    project.availabilityStatus === 'out_of_stock'
      ? 'text-[#d4d4d8]'
      : 'text-[#f3c380]';

  return (
    <article className="group flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`${openCaseLabel}: ${project.title}`}
        className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-line bg-surface">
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

          {hasOverlay && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-baseline justify-between gap-3 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-3.5 pb-3 pt-11">
              <span
                className={`text-xs font-medium tracking-[0.01em] ${statusColorClass}`}
              >
                {project.availability}
              </span>
              {project.price && (
                <span className="shrink-0 whitespace-nowrap text-sm font-semibold tabular-nums tracking-tight text-[#f7f4ee] sm:text-[15px]">
                  {project.price}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-1 flex-col">
          <div className="flex items-center justify-between gap-4 font-mono text-[11px] text-subtle">
            <div className="flex items-center gap-2.5">
              <span>{project.categoryLabel}</span>

              {project.finishes.length > 0 && (
                <span
                  aria-label={project.finishes.map((f) => f.label).join(', ')}
                  className="inline-flex items-center gap-1"
                >
                  {project.finishes.slice(0, 4).map((finish) => (
                    <svg
                      key={finish.id}
                      viewBox="0 0 10 10"
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-[2px] border border-black/20 dark:border-white/25"
                    >
                      <rect width="10" height="10" fill={finish.color} />
                    </svg>
                  ))}
                </span>
              )}
            </div>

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
  );
};
