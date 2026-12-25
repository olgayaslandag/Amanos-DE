'use client';

import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ARCHITECTURAL_SYSTEMS, localizeSystems } from '@/lib/amanos-data';
import { useI18n } from '@/lib/i18n';
import { useCarousel } from '@/hooks/use-carousel';
import SafeImage from './SafeImage';
import { routesFor } from '@/lib/urls';
import { openQuoteModal } from './QuoteModal';

interface ArchitecturalSectionProps {
  onRequestQuote: (categoryLabel: string) => void;
}

export default function ArchitecturalSection({ onRequestQuote: _onRequestQuote }: ArchitecturalSectionProps) {
  const { t, lang } = useI18n();
  const r = routesFor(lang);
  const systems = localizeSystems(ARCHITECTURAL_SYSTEMS, t);
  const {
    trackRef,
    activeIndex,
    pageCount,
    syncScrollState,
    scrollToIndex,
    handlePrev,
    handleNext,
    pauseHandlers,
  } = useCarousel({ itemCount: systems.length, intervalMs: 4500 });

  return (
    <section
      id="mimari"
      className="bg-light-surface-container-low border-y border-light-outline-variant"
      {...pauseHandlers}
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
              {t.archSection.eyebrow}
            </span>
            <h2 className="font-headline text-[24px] leading-[30px] lg:text-[32px] lg:leading-[38px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
              {t.archSection.title}
            </h2>
            <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
              {t.archSection.desc}
            </p>
          </div>
          <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
            <button
              type="button"
              onClick={() => openQuoteModal({ system: t.consultation.systemCatalog })}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-bold text-light-secondary hover:underline shrink-0 whitespace-nowrap cursor-pointer"
            >
              <span>{t.archSection.quoteCta}</span>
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

        {/* Architectural series carousel */}
        <div
          ref={trackRef}
          onScroll={syncScrollState}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {systems.map((item) => (
            <Link
              key={item.id}
              href={r.system(item.id)}
              className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] text-left group relative overflow-hidden rounded-md border border-light-outline-variant bg-light-primary-container aspect-[4/3] flex flex-col justify-end p-5 transition-transform duration-200 ease-out hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
            >
              <SafeImage
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 86vw, (max-width: 1024px) 50vw, 33vw"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                fallbackLabel={item.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-light-primary/80 via-light-primary/45 to-transparent" />
              <div className="relative z-10 flex flex-col gap-1 drop-shadow-[0_1px_2px_rgba(4,9,17,0.55)]">
                <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-inverse-on-surface">
                  {item.kicker}
                </span>
                <h3 className="font-headline text-[20px] leading-[26px] font-bold text-white">
                  {item.title}
                </h3>
                <p className="font-body text-[13px] leading-[18px] text-light-on-primary-container">
                  {item.shortDesc}
                </p>
              </div>
            </Link>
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
