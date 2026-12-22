import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageRoute, TranslationDictionary } from '../i18n/translations';
import { SafeImage } from './SafeImage';

interface HeroProps {
  t: TranslationDictionary['hero'];
  onNavigate: (route: PageRoute) => void;
}

export const Hero: React.FC<HeroProps> = ({ t, onNavigate }) => {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left typographic anchor */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="space-y-6">
              <p className="font-mono text-xs tracking-wide text-muted">
                {t.kicker}
              </p>

              <h1 className="text-balance text-[clamp(2.1rem,3.9vw,3.35rem)] font-semibold leading-[1.09] tracking-[-0.025em] text-ink">
                {t.headline}
              </h1>

              <p className="max-w-[52ch] text-base leading-[1.65] text-muted sm:text-[17px]">
                {t.subtitle}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-accent px-6 py-2.5 text-sm font-semibold text-accent-ink transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <span>{t.primaryCta}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-md border border-line-strong px-6 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                {t.secondaryCta}
              </button>
            </div>
          </div>

          {/* Right dark atmospheric studio photograph */}
          <figure className="flex flex-col lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-line bg-surface">
              <SafeImage
                src={t.imageUrl}
                alt={t.imageAlt}
                fallbackTitle="PrimalWorkflow"
                loading="eager"
                className="h-full w-full object-cover object-center"
              />
            </div>
            {t.imageCaption && (
              <figcaption className="mt-3 text-balance font-mono text-[11px] leading-relaxed text-subtle">
                {t.imageCaption}
              </figcaption>
            )}
          </figure>
        </div>
      </div>
    </section>
  );
};
