import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Link2, X } from 'lucide-react';
import type { ProjectItem, TranslationDictionary } from '../i18n/translations';
import { formatHashForProject } from '../utils/preferences';
import { SafeImage } from './SafeImage';
import { WorkflowSchematic } from './WorkflowSchematic';

interface ProjectModalProps {
  project: ProjectItem | null;
  labels: TranslationDictionary['projects']['modal'];
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  labels,
  onClose,
  onNavigate,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) {
      return;
    }

    const previousActive = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigate(-1);
      } else if (event.key === 'ArrowRight') {
        onNavigate(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousActive?.focus();
    };
  }, [project, onClose, onNavigate]);

  if (!project) {
    return null;
  }

  const handleCopyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}${formatHashForProject(project.slug)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.history.replaceState(null, '', formatHashForProject(project.slug));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${labels.dialogLabel}: ${project.title}`}
        className="relative my-auto w-full max-w-3xl overflow-hidden rounded-lg border border-line-strong bg-canvas text-ink shadow-2xl"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
          <div className="min-w-0 font-mono text-xs tabular-nums text-subtle">
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true" className="mx-1.5 opacity-50">
              ·
            </span>
            <span>{project.year}</span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-line px-3 font-mono text-xs text-muted transition-colors duration-150 hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
                  <span className="text-ink">{labels.copied}</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>{labels.copyLink}</span>
                </>
              )}
            </button>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={labels.close}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted transition-colors duration-150 hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X className="h-4.5 w-4.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="max-h-[calc(90vh-8rem)] overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-md border border-line bg-surface">
            {project.imageUrl ? (
              <SafeImage
                src={project.imageUrl}
                alt={project.imageAlt}
                fallbackTitle={project.title}
                loading="eager"
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <WorkflowSchematic title={project.imageAlt} />
            )}
          </div>

          <h2 className="mt-6 text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {project.title}
          </h2>
          <p className="mt-2 max-w-[62ch] text-base leading-relaxed text-muted">
            {project.summary}
          </p>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-line py-4 font-mono text-xs sm:grid-cols-3">
            <div>
              <dt className="text-subtle">{labels.roleLabel}</dt>
              <dd className="mt-1 text-ink">{project.role}</dd>
            </div>
            <div>
              <dt className="text-subtle">{labels.yearLabel}</dt>
              <dd className="mt-1 tabular-nums text-ink">{project.year}</dd>
            </div>
            <div>
              <dt className="text-subtle">{labels.statusLabel}</dt>
              <dd className="mt-1 text-ink">{project.status}</dd>
            </div>
          </dl>

          <div className="mt-6 space-y-4">
            <h3 className="font-mono text-xs text-subtle">
              {labels.overviewLabel}
            </h3>
            <div className="space-y-3.5 text-[15px] leading-[1.7] text-ink/90">
              {project.paragraphs.map((paragraph, index) => (
                <p key={index} className="max-w-[65ch]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-line pt-6 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="font-mono text-xs text-subtle">
                {labels.specsLabel}
              </h3>
              <dl className="mt-3 divide-y divide-line text-sm">
                {project.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-baseline sm:gap-4"
                  >
                    <dt className="font-mono text-xs text-muted">{spec.label}</dt>
                    <dd className="text-left text-ink sm:text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="md:col-span-5">
              <h3 className="font-mono text-xs text-subtle">
                {labels.outcomeLabel}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/90">
                {project.outcome}
              </p>
            </div>
          </div>
        </div>

        {/* Footer navigation */}
        <div className="flex items-center justify-between gap-4 border-t border-line px-6 py-3.5">
          <button
            type="button"
            onClick={() => onNavigate(-1)}
            className="inline-flex min-h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-md px-2 font-mono text-xs text-muted transition-colors duration-150 hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>{labels.prev}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(1)}
            className="inline-flex min-h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-md px-2 font-mono text-xs text-muted transition-colors duration-150 hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>{labels.next}</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </div>
  );
};
