import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send, X } from 'lucide-react';
import { buildTelegramInquiryUrl } from '../content/builders';
import type { TranslationDictionary } from '../i18n/translations';

interface AboutSectionProps {
  t: TranslationDictionary['about'];
  inquiryProjectTitle?: string | null;
  onClearInquiry?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  t,
  inquiryProjectTitle,
  onClearInquiry,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const mailSubject = inquiryProjectTitle
    ? `${t.inquirySubjectPrefix}: ${inquiryProjectTitle}`
    : 'PrimalWorkflow';
  const mailtoHref = `mailto:${t.colophon.email}?subject=${encodeURIComponent(mailSubject)}`;
  const telegramHref = buildTelegramInquiryUrl(
    t.telegramUrl,
    inquiryProjectTitle
      ? `${t.inquirySubjectPrefix}: ${inquiryProjectTitle}`
      : undefined
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(t.colophon.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="about"
      className="pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Philosophy header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-4 lg:col-span-5">
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {t.sectionTitle}
            </h1>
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
                    href={telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
                  >
                    {t.telegramHandle}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Principles */}
        {t.principles.length > 0 && (
          <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
            {t.principles.map((principle) => (
              <div key={principle.number} className="border-t border-line pt-6">
                <span className="font-mono text-xs tabular-nums text-accent">
                  {principle.number}
                </span>
                <h2 className="mt-3 text-base font-semibold tracking-tight text-ink">
                  {principle.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Dedicated Contact Block */}
        <div
          id="contact"
          className="mt-20 border-t border-line pt-14"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-3 lg:col-span-5">
              <h2 className="text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {t.contactTitle}
              </h2>
              <p className="max-w-[44ch] text-sm leading-relaxed text-muted sm:text-[15px]">
                {t.contactIntro}
              </p>
              <p className="font-mono text-xs text-subtle">{t.responseNote}</p>
            </div>

            <div className="space-y-6 lg:col-span-7">
              {inquiryProjectTitle && (
                <div className="flex items-center justify-between gap-4 rounded-md border border-line-strong bg-surface px-4 py-3 text-sm">
                  <div className="min-w-0">
                    <span className="font-mono text-xs text-accent">
                      {t.inquiryBannerLabel}:
                    </span>{' '}
                    <span className="font-medium text-ink">
                      {inquiryProjectTitle}
                    </span>
                  </div>
                  {onClearInquiry && (
                    <button
                      type="button"
                      onClick={onClearInquiry}
                      aria-label={t.inquiryClear}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-muted transition-colors duration-150 hover:bg-canvas hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <X className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                >
                  <Send className="h-4 w-4" strokeWidth={2} />
                  <span>{t.openTelegram}</span>
                </a>

                <a
                  href={mailtoHref}
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-line-strong px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                  <span>{t.sendEmail}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-line px-5 py-2.5 font-mono text-xs text-muted transition-colors duration-150 hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-accent" strokeWidth={2} />
                      <span className="text-ink">{t.emailCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>{t.copyEmail}</span>
                    </>
                  )}
                </button>

                <a
                  href={t.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-line px-5 py-2.5 font-mono text-xs text-muted transition-colors duration-150 hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                >
                  <span>{t.openGithub}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
