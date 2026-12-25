'use client';

import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { localizeReferences } from '@/lib/amanos-data';
import { useI18n } from '@/lib/i18n';
import { useCarousel } from '@/hooks/use-carousel';
import SafeImage from './SafeImage';
import { routesFor } from '@/lib/urls';
import { openQuoteModal } from './QuoteModal';

interface ReferencesSectionProps {
  onRequestQuote: (projectContext: string) => void;
}

export default function ReferencesSection({ onRequestQuote: _onRequestQuote }: ReferencesSectionProps) {
  const { t, lang } = useI18n();
  const r = routesFor(lang);
  const visibleProjects = localizeReferences(t);
  const {
    trackRef,
    activeIndex,
    pageCount,
    syncScrollState,
    scrollToIndex,
    handlePrev,
    handleNext,
    pauseHandlers,
  } = useCarousel({ itemCount: visibleProjects.length, intervalMs: 5000 });

  return (
    <section
      id="referanslar"
      className="bg-light-surface-container-low border-t border-light-outline-variant"
      {...pauseHandlers}
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
              {t.referencesSection.eyebrow}
            </span>
            <h2 className="font-headline text-[24px] leading-[30px] lg:text-[32px] lg:leading-[38px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
              {t.referencesSection.title}
            </h2>
            <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
              {t.referencesSection.desc}
            </p>
          </div>
          <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
            <button
              type="button"
              onClick={() => openQuoteModal({ system: t.referencesSection.requestCta })}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-bold text-light-secondary hover:underline shrink-0 whitespace-nowrap cursor-pointer"
            >
              <span>{t.referencesSection.requestCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            {pageCount > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={t.hero.prev}
                  onClick={handlePrev}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface transition-colors duration-150 hover:border-light-secondary hover:text-light-secondary cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label={t.hero.next}
                  onClick={handleNext}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface transition-colors duration-150 hover:border-light-secondary hover:text-light-secondary cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* References carousel */}
        <div
          ref={trackRef}
          onScroll={syncScrollState}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 items-stretch [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col"
              >
                <Link
                  href={`${r.references}/${project.id}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-light-primary-container"
                  aria-label={`${t.referencesSection.viewProject}: ${project.title}`}
                >
                  <SafeImage
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 640px) 86vw, (max-width: 1024px) 50vw, 33vw"
                    className="w-full h-full object-cover"
                    fallbackLabel={project.title}
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <Link
                      href={`${r.references}/${project.id}`}
                      className="font-headline text-[18px] leading-[24px] font-bold text-light-on-surface hover:text-light-secondary hover:underline"
                    >
                      {project.title}
                    </Link>
                    <p className="font-body text-[13px] leading-[19px] text-light-on-surface-variant">
                      {project.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2">
                    <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-on-surface-variant">
                      {project.systemsTag}
                    </span>
                    <button
                      type="button"
                      onClick={() => openQuoteModal({ system: t.referencesSection.requestCta })}
                      className="inline-flex items-center gap-1 font-label text-[12px] font-bold text-light-secondary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{t.referencesSection.requestCta}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
          ))}
        </div>

        {/* Carousel indicator bar */}
        {pageCount > 1 && (
          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label={t.hero.tabsAria}>
              {Array.from({ length: pageCount }).map((_, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${t.hero.slide} ${idx + 1}`}
                    onClick={() => scrollToIndex(idx)}
                    className="py-2 flex items-center cursor-pointer"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-150 ${
                        isActive
                          ? 'w-10 bg-light-secondary'
                          : 'w-5 bg-light-outline-variant hover:bg-light-on-surface-variant/60'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[12px] font-medium text-light-on-surface-variant tabular-nums">
              0{activeIndex + 1} / 0{pageCount}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
