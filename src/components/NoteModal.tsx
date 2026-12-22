import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Link2, X } from 'lucide-react';
import type { NoteItem, TranslationDictionary } from '../i18n/translations';
import { formatHashForNote } from '../utils/preferences';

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

  useEffect(() => {
    setCopied(false);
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

  if (!note) {
    return null;
  }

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
            <time dateTime={note.date}>{note.date}</time>
            <span aria-hidden="true" className="mx-1.5 opacity-50">
              ·
            </span>
            <span>{note.tag}</span>
            <span aria-hidden="true" className="mx-1.5 opacity-50">
              ·
            </span>
            <span>{note.readTime}</span>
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
        <article className="max-h-[calc(90vh-8rem)] overflow-y-auto px-6 py-8 sm:px-10 sm:py-10">
          <h2 className="text-balance text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-[1.85rem]">
            {note.title}
          </h2>

          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
            {note.excerpt}
          </p>

          <div className="mt-8 space-y-5 border-t border-line pt-8 text-[15.5px] leading-[1.75] text-ink/90">
            {note.paragraphs.map((paragraph, index) => (
              <p key={index} className="max-w-[65ch]">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 rounded-md border border-line bg-surface p-5">
            <p className="font-mono text-xs text-accent">
              {labels.takeawayLabel}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink">
              {note.keyTakeaway}
            </p>
          </div>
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
  );
};
