import React from 'react';
import type { TranslationDictionary } from '../i18n/translations';

interface AboutSectionProps {
  t: TranslationDictionary['about'];
}

export const AboutSection: React.FC<AboutSectionProps> = ({ t }) => {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-4 lg:col-span-5">
            <h2 className="text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {t.sectionTitle}
            </h2>
            <p className="text-lg font-medium leading-snug text-ink/90">
              {t.lead}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <p className="max-w-[65ch] text-base leading-[1.7] text-muted">
              {t.body}
            </p>

            <dl className="grid grid-cols-1 gap-x-6 gap-y-4 border-t border-line pt-6 font-mono text-xs sm:grid-cols-[0.9fr_1.5fr_1.1fr]">
              <div>
                <dt className="text-subtle">{t.colophon.domainLabel}</dt>
                <dd className="mt-1 text-ink">{t.colophon.domain}</dd>
              </div>
              <div>
                <dt className="text-subtle">{t.colophon.focusLabel}</dt>
                <dd className="mt-1 text-ink">{t.colophon.focusValue}</dd>
              </div>
              <div>
                <dt className="text-subtle">{t.colophon.contactLabel}</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${t.colophon.email}`}
                    className="text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
                  >
                    {t.colophon.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
          {t.principles.map((principle) => (
            <div
              key={principle.number}
              className="border-t border-line pt-6"
            >
              <span className="font-mono text-xs tabular-nums text-accent">
                {principle.number}
              </span>
              <h3 className="mt-3 text-base font-semibold tracking-tight text-ink">
                {principle.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
