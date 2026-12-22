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
  X,
} from 'lucide-react';
import type {
  NoteItem,
  ProjectMediaItem,
  TranslationDictionary,
} from '../i18n/translations';
import { formatHashForNote } from '../utils/preferences';
import { MediaLightbox } from './MediaLightbox';
import { SafeImage } from './SafeImage';

interface NoteModalProps {
  note: NoteItem | null;
  labels: TranslationDictionary['notes']['modal'];
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
}

export const NoteModal: React.FC<NoteModalProps> = ({
  note,
  labels,
  onClose,
  onNavigate,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setCopied(false);
    setActiveMediaIndex(0);
    setLightboxOpen(false);
  }, [note?.id]);

  useEffect(() => {
    if (!note) {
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
  }, [note, onClose, onNavigate]);

  const gallery = useMemo<ProjectMediaItem[]>(() => {
    if (!note) {
      return [];
    }
    if (note.gallery.length > 0) {
      return note.gallery;
    }
    if (note.imageUrl) {
      return [
        {
          id: `${note.slug}-cover`,
          kind: 'image',
          url: note.imageUrl,
          posterUrl: '',
          caption: '',
          alt: note.imageAlt || note.title,
        },
      ];
    }
    return [];
  }, [note]);

  if (!note) {
    return null;
  }

  const metaParts = [note.date, note.tag, note.readTime].filter(Boolean);
  const safeMediaIndex =
    gallery.length > 0 ? Math.min(activeMediaIndex, gallery.length - 1) : 0;
  const activeMedia = gallery[safeMediaIndex] ?? null;

  const stepMedia = (direction: -1 | 1) => {
    if (gallery.length <= 1) {
      return;
    }
    setActiveMediaIndex(
      (prev) => (prev + direction + gallery.length) % gallery.length
    );
  };

  const handleCopyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}${formatHashForNote(note.slug)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.history.replaceState(null, '', formatHashForNote(note.slug));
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
          aria-label={`${labels.dialogLabel}: ${note.title}`}
          className="relative my-auto w-full max-w-2xl overflow-hidden rounded-lg border border-line-strong bg-canvas text-ink shadow-2xl"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
            <div className="flex min-w-0 items-center font-mono text-xs tabular-nums text-subtle">
              {metaParts.map((part, index) => (
                <React.Fragment key={`${part}-${index}`}>
                  {index > 0 && (
                    <span aria-hidden="true" className="mx-1.5 opacity-50">
                      ·
                    </span>
                  )}
                  <span>
                    {index === 0 ? (
                      <time dateTime={note.date}>{part}</time>
                    ) : (
                      part
                    )}
                  </span>
                </React.Fragment>
              ))}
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

          {/* Reading pane */}
          <article className="max-h-[calc(90vh-8rem)] overflow-y-auto px-6 py-7 sm:px-10 sm:py-8">
            {activeMedia && (
              <div
                aria-label={labels.mediaGalleryLabel}
                className="mb-6 space-y-2.5"
              >
                <div className="group/media relative aspect-[16/9] max-h-[320px] w-full overflow-hidden rounded-md border border-line bg-surface">
                  {activeMedia.kind === 'image' ? (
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
                        fallbackTitle={note.title}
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
                  )}

                  {gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => stepMedia(-1)}
                        aria-label={labels.prevMedia}
                        className="absolute left-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md bg-black/60 text-white backdrop-blur-xs transition-colors duration-150 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <ChevronLeft className="h-4 w-4" strokeWidth={2} />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepMedia(1)}
                        aria-label={labels.nextMedia}
                        className="absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md bg-black/60 text-white backdrop-blur-xs transition-colors duration-150 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <ChevronRight className="h-4 w-4" strokeWidth={2} />
                      </button>
                      <div className="pointer-events-none absolute bottom-3 right-3 rounded bg-black/65 px-2 py-0.5 font-mono text-[11px] tabular-nums text-white">
                        {safeMediaIndex + 1} / {gallery.length}
                      </div>
                    </>
                  )}
                </div>

                {activeMedia.caption && (
                  <p className="font-mono text-[11px] text-subtle">
                    {activeMedia.caption}
                  </p>
                )}

                {gallery.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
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
                              fallbackTitle={note.title}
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
            )}

            <h2 className="text-balance text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-[1.85rem]">
              {note.title}
            </h2>

            {note.excerpt && (
              <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
                {note.excerpt}
              </p>
            )}

            <div className="mt-7 space-y-5 border-t border-line pt-7 text-[15.5px] leading-[1.75] text-ink/90">
              {note.paragraphs.length > 0 ? (
                note.paragraphs.map((paragraph, index) => (
                  <p key={index} className="max-w-[65ch]">
                    {paragraph}
                  </p>
                ))
              ) : (
                <p className="text-sm text-muted">{labels.noBodyHint}</p>
              )}
            </div>

            {note.keyTakeaway && (
              <div className="mt-8 rounded-md border border-line bg-surface p-5">
                <p className="font-mono text-xs text-accent">
                  {labels.takeawayLabel}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  {note.keyTakeaway}
                </p>
              </div>
            )}
          </article>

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
          fallbackTitle={note.title}
          onClose={() => setLightboxOpen(false)}
          onChangeIndex={setActiveMediaIndex}
        />
      )}
    </>
  );
};
