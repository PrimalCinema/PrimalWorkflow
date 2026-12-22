import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Link2,
  Maximize2,
  Play,
  Send,
  X,
} from 'lucide-react';
import {
  buildTelegramInquiryUrl,
  formatAvailabilityLabel,
} from '../content/builders';
import type { AvailabilityStatus } from '../content/types';
import type {
  ProjectFinishItem,
  ProjectItem,
  ProjectMediaItem,
  TranslationDictionary,
} from '../i18n/translations';
import { formatHashForProject } from '../utils/preferences';
import { MediaLightbox } from './MediaLightbox';
import { SafeImage } from './SafeImage';
import { WorkflowSchematic } from './WorkflowSchematic';

interface ProjectModalProps {
  project: ProjectItem | null;
  telegramUrl: string;
  labels: TranslationDictionary['projects']['modal'];
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
  onInquire: (projectTitle: string) => void;
}

function getAvailabilityToneClass(status?: AvailabilityStatus): string {
  switch (status) {
    case 'in_stock':
      return 'text-accent';
    case 'made_to_order':
      return 'text-ink';
    case 'in_progress':
      return 'text-muted';
    case 'out_of_stock':
      return 'text-subtle';
    default:
      return 'text-accent';
  }
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  telegramUrl,
  labels,
  onClose,
  onNavigate,
  onInquire,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [selectedFinishId, setSelectedFinishId] = useState<string>('');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setCopied(false);
    setActiveMediaIndex(0);
    setSelectedFinishId(project?.finishes[0]?.id ?? '');
    setLightboxOpen(false);
  }, [project?.id, project?.finishes]);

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

  const gallery = useMemo<ProjectMediaItem[]>(() => {
    if (!project) {
      return [];
    }
    if (project.gallery.length > 0) {
      return project.gallery;
    }
    if (project.imageUrl) {
      return [
        {
          id: `${project.slug}-cover`,
          kind: 'image',
          url: project.imageUrl,
          posterUrl: '',
          caption: '',
          alt: project.imageAlt,
        },
      ];
    }
    return [];
  }, [project]);

  if (!project) {
    return null;
  }

  const safeMediaIndex =
    gallery.length > 0 ? Math.min(activeMediaIndex, gallery.length - 1) : 0;
  const activeMedia = gallery[safeMediaIndex] ?? null;

  const activeFinish: ProjectFinishItem | null =
    project.finishes.find((item) => item.id === selectedFinishId) ??
    project.finishes[0] ??
    null;

  const standaloneAvailability = formatAvailabilityLabel(
    project.availability,
    project.price
  );

  const inquiryLabel = activeFinish
    ? `${project.title} (${labels.inquireFinishLabel}: ${activeFinish.label})`
    : project.title;

  const telegramMessage = `${labels.inquireMessagePrefix} ${inquiryLabel}`;
  const telegramHref = buildTelegramInquiryUrl(telegramUrl, telegramMessage);

  const handleSelectFinish = (finish: ProjectFinishItem) => {
    setSelectedFinishId(finish.id);
    if (finish.imageUrl) {
      const targetIndex = gallery.findIndex(
        (item) => item.url === finish.imageUrl
      );
      if (targetIndex >= 0) {
        setActiveMediaIndex(targetIndex);
      }
    }
  };

  const stepMedia = (direction: -1 | 1) => {
    if (gallery.length <= 1) {
      return;
    }
    setActiveMediaIndex(
      (prev) => (prev + direction + gallery.length) % gallery.length
    );
  };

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
    <>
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
            <div className="min-w-0 font-mono text-xs text-subtle">
              <span>{project.categoryLabel}</span>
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
          <div className="max-h-[calc(92vh-7.5rem)] overflow-y-auto px-6 py-5 sm:px-8 sm:py-6">
            {/* Media gallery */}
            <div aria-label={labels.mediaGalleryLabel} className="space-y-2.5">
              <div className="group/media relative aspect-[16/9] max-h-[360px] w-full overflow-hidden rounded-md border border-line bg-surface">
                {activeMedia ? (
                  activeMedia.kind === 'image' ? (
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label={labels.expandPhoto}
                      className="block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                    >
                      <SafeImage
                        key={activeMedia.url}
                        src={activeMedia.url}
                        alt={activeMedia.alt}
                        fallbackTitle={project.title}
                        loading="eager"
                        className="h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/media:scale-[1.015]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-black/55 text-white opacity-80 backdrop-blur-xs transition-opacity duration-150 group-hover/media:opacity-100"
                      >
                        <Maximize2 className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                    </button>
                  ) : activeMedia.kind === 'video' ? (
                    <video
                      key={activeMedia.url}
                      src={activeMedia.url}
                      poster={activeMedia.posterUrl || undefined}
                      controls
                      playsInline
                      preload="metadata"
                      className="h-full w-full bg-black object-contain"
                    />
                  ) : (
                    <iframe
                      key={activeMedia.url}
                      src={activeMedia.url}
                      title={activeMedia.alt}
                      className="h-full w-full border-0 bg-black"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  )
                ) : (
                  <WorkflowSchematic title={project.imageAlt} />
                )}

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        stepMedia(-1);
                      }}
                      aria-label={labels.prevMedia}
                      className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md bg-black/60 text-white backdrop-blur-xs transition-colors duration-150 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <ChevronLeft className="h-4.5 w-4.5" strokeWidth={2} />
                    </button>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        stepMedia(1);
                      }}
                      aria-label={labels.nextMedia}
                      className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md bg-black/60 text-white backdrop-blur-xs transition-colors duration-150 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <ChevronRight className="h-4.5 w-4.5" strokeWidth={2} />
                    </button>
                    <div className="pointer-events-none absolute bottom-3 right-3 rounded bg-black/65 px-2 py-0.5 font-mono text-[11px] tabular-nums text-white">
                      {safeMediaIndex + 1} / {gallery.length}
                    </div>
                  </>
                )}
              </div>

              {activeMedia?.caption && (
                <p className="font-mono text-[11px] text-subtle">
                  {activeMedia.caption}
                </p>
              )}

              {gallery.length > 1 && (
                <div className="flex gap-2.5 overflow-x-auto pb-1">
                  {gallery.map((media, index) => {
                    const isActive = index === safeMediaIndex;
                    const isVideo =
                      media.kind === 'video' || media.kind === 'embed';
                    return (
                      <button
                        key={media.id}
                        type="button"
                        onClick={() => setActiveMediaIndex(index)}
                        aria-label={`${index + 1} / ${gallery.length}${
                          isVideo ? ` · ${labels.videoBadge}` : ''
                        }`}
                        aria-pressed={isActive}
                        className={`relative aspect-[4/3] w-16 shrink-0 overflow-hidden rounded border bg-surface transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          isActive
                            ? 'border-accent ring-2 ring-accent/70 ring-offset-1 ring-offset-canvas'
                            : 'border-line opacity-75 hover:opacity-100'
                        }`}
                      >
                        {media.kind === 'image' ? (
                          <SafeImage
                            src={media.url}
                            alt={media.alt}
                            fallbackTitle={project.title}
                            className="h-full w-full object-cover object-center"
                          />
                        ) : media.posterUrl ? (
                          <SafeImage
                            src={media.posterUrl}
                            alt={media.alt}
                            fallbackTitle={labels.videoBadge}
                            className="h-full w-full object-cover object-center"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-[#14161a] text-white/80">
                            <Play className="h-4 w-4" strokeWidth={1.75} />
                          </div>
                        )}
                        {isVideo && (
                          <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35 text-white">
                            <Play
                              className="h-4 w-4 fill-white/90"
                              strokeWidth={1.5}
                            />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-6 space-y-2">
              <h2 className="text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {project.title}
              </h2>
              <p className="max-w-[54ch] text-base leading-relaxed text-muted">
                {project.summary}
              </p>
            </div>

            {/* Finish list with availability status & price OR standalone availability row */}
            {project.finishes.length > 0 ? (
              <div className="mt-6">
                <div className="flex items-center justify-between gap-4 pb-2 font-mono text-[11px] text-subtle">
                  <span>{labels.finishLabel}</span>
                  <span>{labels.availabilityLabel}</span>
                </div>

                <ul className="divide-y divide-line border-y border-line">
                  {project.finishes.map((finish) => {
                    const isSelected = finish.id === activeFinish?.id;
                    const rowStatus =
                      finish.availability || project.availability;
                    const rowStatusEnum =
                      finish.availabilityStatus ?? project.availabilityStatus;
                    const rowPrice = finish.price || project.price;

                    return (
                      <li key={finish.id}>
                        <button
                          type="button"
                          onClick={() => handleSelectFinish(finish)}
                          aria-pressed={isSelected}
                          className={`flex w-full items-center justify-between gap-4 border-l-2 px-3 py-3 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${
                            isSelected
                              ? 'border-l-accent bg-surface/90 text-ink'
                              : 'border-l-transparent text-muted hover:bg-surface/40 hover:text-ink'
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <svg
                              viewBox="0 0 14 14"
                              aria-hidden="true"
                              className="h-3.5 w-3.5 shrink-0 rounded-[2px] border border-black/20 dark:border-white/25"
                            >
                              <rect
                                width="14"
                                height="14"
                                fill={finish.color}
                              />
                            </svg>
                            <span className="truncate text-sm font-medium text-ink">
                              {finish.label}
                            </span>
                          </span>

                          <span className="flex shrink-0 items-center gap-2 font-mono text-xs tabular-nums">
                            {rowStatus && (
                              <span
                                className={getAvailabilityToneClass(
                                  rowStatusEnum
                                )}
                              >
                                {rowStatus}
                              </span>
                            )}
                            {rowStatus && rowPrice && (
                              <span
                                aria-hidden="true"
                                className="text-subtle opacity-60"
                              >
                                ·
                              </span>
                            )}
                            {rowPrice && (
                              <span className="font-medium text-ink">
                                {rowPrice}
                              </span>
                            )}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : (
              standaloneAvailability && (
                <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 border-y border-line py-4 font-mono text-xs">
                  <span className="text-subtle">
                    {labels.availabilityLabel}
                  </span>
                  <span className="flex items-center gap-2 tabular-nums">
                    {project.availability && (
                      <span
                        className={getAvailabilityToneClass(
                          project.availabilityStatus
                        )}
                      >
                        {project.availability}
                      </span>
                    )}
                    {project.availability && project.price && (
                      <span aria-hidden="true" className="text-subtle opacity-60">
                        ·
                      </span>
                    )}
                    {project.price && (
                      <span className="font-medium text-ink">
                        {project.price}
                      </span>
                    )}
                  </span>
                </div>
              )
            )}

            {/* Primary Contact Action (Telegram @Primallongboards) */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-accent px-5 py-2 text-sm font-semibold text-accent-ink transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <Send className="h-4 w-4" strokeWidth={2} />
                <span>{labels.inquireCta}</span>
              </a>
              <button
                type="button"
                onClick={() => onInquire(inquiryLabel)}
                className="inline-flex min-h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-md border border-line-strong px-4 py-2 text-sm font-medium text-ink transition-colors duration-150 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                {labels.contactPageCta}
              </button>
            </div>

            {project.paragraphs.length > 0 && (
              <div className="mt-8 space-y-4">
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
            )}

            {(project.specs.length > 0 || project.outcome) && (
              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-line pt-6 md:grid-cols-12">
                {project.specs.length > 0 && (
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
                          <dt className="font-mono text-xs text-muted">
                            {spec.label}
                          </dt>
                          <dd className="text-left text-ink sm:text-right">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {project.outcome && (
                  <div
                    className={
                      project.specs.length > 0
                        ? 'md:col-span-5'
                        : 'md:col-span-12'
                    }
                  >
                    <h3 className="font-mono text-xs text-subtle">
                      {labels.outcomeLabel}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/90">
                      {project.outcome}
                    </p>
                  </div>
                )}
              </div>
            )}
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

      {lightboxOpen && gallery.length > 0 && (
        <MediaLightbox
          items={gallery}
          activeIndex={safeMediaIndex}
          closeLabel={labels.closeLightbox}
          prevLabel={labels.prevMedia}
          nextLabel={labels.nextMedia}
          fallbackTitle={project.title}
          onClose={() => setLightboxOpen(false)}
          onChangeIndex={setActiveMediaIndex}
        />
      )}
    </>
  );
};
