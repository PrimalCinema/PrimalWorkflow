import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectMediaItem } from '../i18n/translations';
import { SafeImage } from './SafeImage';

interface MediaLightboxProps {
  items: readonly ProjectMediaItem[];
  activeIndex: number;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  fallbackTitle: string;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export const MediaLightbox: React.FC<MediaLightboxProps> = ({
  items,
  activeIndex,
  closeLabel,
  prevLabel,
  nextLabel,
  fallbackTitle,
  onClose,
  onChangeIndex,
}) => {
  const imageItems = items.filter((item) => item.kind === 'image');
  const current = items[activeIndex];
  const currentImagePos = current
    ? imageItems.findIndex((item) => item.id === current.id)
    : -1;

  const stepImage = (direction: -1 | 1) => {
    if (imageItems.length <= 1 || currentImagePos === -1) {
      return;
    }
    const nextImage =
      imageItems[
        (currentImagePos + direction + imageItems.length) % imageItems.length
      ];
    if (!nextImage) {
      return;
    }
    const targetIndex = items.findIndex((item) => item.id === nextImage.id);
    if (targetIndex >= 0) {
      onChangeIndex(targetIndex);
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        event.stopImmediatePropagation();
        stepImage(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        event.stopImmediatePropagation();
        stepImage(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  });

  if (!current || current.kind !== 'image') {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.alt || fallbackTitle}
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/95 p-4 backdrop-blur-xs sm:p-8"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-4 sm:p-6">
        <div className="pointer-events-auto font-mono text-xs tabular-nums text-white/75">
          {imageItems.length > 1 && currentImagePos >= 0 && (
            <span>
              {currentImagePos + 1} / {imageItems.length}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-white transition-colors duration-150 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <X className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>

      <div
        className="relative flex max-h-[84vh] max-w-[94vw] items-center justify-center"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
      >
        <SafeImage
          key={current.url}
          src={current.url}
          alt={current.alt}
          fallbackTitle={fallbackTitle}
          loading="eager"
          className="max-h-[84vh] max-w-[94vw] rounded-sm object-contain select-none"
        />
      </div>

      {imageItems.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => stepImage(-1)}
            aria-label={prevLabel}
            className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md bg-white/10 text-white transition-colors duration-150 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={() => stepImage(1)}
            aria-label={nextLabel}
            className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md bg-white/10 text-white transition-colors duration-150 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:right-6"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={2} />
          </button>
        </>
      )}

      {current.caption && (
        <p className="mt-4 max-w-[70ch] text-center font-mono text-xs text-white/80">
          {current.caption}
        </p>
      )}
    </div>
  );
};
