'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import SafeImage from './SafeImage';
import { routesFor } from '@/lib/urls';
import { openQuoteModal } from './QuoteModal';
import aboutImg from '@/src/assets/images/ida_office_partition_1797949730753.jpg';
import skylightImg from '@/src/assets/images/ural_skylight_system_1798188001629.jpg';
import qualityImg from '@/src/assets/images/hekla_bromo_facade_1797936611665.jpg';

interface AboutSectionProps {
  onRequestQuote?: (context: string) => void;
}

export default function AboutSection(_props: AboutSectionProps) {
  const { t, lang } = useI18n();
  const r = routesFor(lang);
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = [
    {
      id: 'about-intro',
      eyebrow: t.about.eyebrow,
      title: t.about.title,
      subtitle: undefined,
      desc: t.about.intro,
      ctaLabel: t.about.cta,
      ctaHref: undefined,
      image: aboutImg,
      imageAlt: t.about.title,
    },
    {
      id: 'beratung',
      eyebrow: t.about.carousel.eyebrow,
      title: t.about.carousel.title,
      subtitle: t.about.carousel.items[0].title,
      desc: t.about.carousel.items[0].desc,
      ctaLabel: t.nav.about,
      ctaHref: r.about,
      image: skylightImg,
      imageAlt: t.about.carousel.items[0].title,
    },
    {
      id: 'garantie',
      eyebrow: t.about.carousel.eyebrow,
      title: t.about.carousel.items[1].title,
      subtitle: undefined,
      desc: t.about.carousel.items[1].desc,
      ctaLabel: t.about.cta,
      ctaHref: undefined,
      image: qualityImg,
      imageAlt: t.about.carousel.items[1].title,
    },
  ];

  const totalSlides = slides.length;
  const activeSlide = slides[index];

  const goTo = useCallback(
    (i: number) => setIndex(((i % totalSlides) + totalSlides) % totalSlides),
    [totalSlides]
  );

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % totalSlides);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, totalSlides]);

  return (
    <section
      id="hakkimizda"
      aria-label={t.about.eyebrow}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      className="relative bg-light-primary-container text-white overflow-hidden min-h-[600px] lg:min-h-[680px] flex flex-col justify-end"
    >
      {/* Full-bleed background slides */}
      <div className="absolute inset-0">
        {slides.map((slide, idx) => {
          const isActive = idx === index;
          return (
            <motion.div
              key={slide.id}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: prefersReducedMotion ? 1 : isActive ? 1 : 1.02,
              }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              className={`absolute inset-0 ${isActive ? 'z-10' : 'z-0 pointer-events-none'}`}
            >
              <SafeImage
                src={slide.image}
                alt={slide.imageAlt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="w-full h-full object-cover"
                fallbackLabel={slide.eyebrow}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-light-primary/55 via-light-primary/25 to-light-primary/85" />
              <div className="absolute inset-0 bg-gradient-to-r from-light-primary/65 via-light-primary/25 to-transparent" />
            </motion.div>
          );
        })}
      </div>

      {/* Content overlay */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 pb-16 pt-28">
        <div className="max-w-2xl flex flex-col gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-4"
            >
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-sm bg-light-secondary text-light-on-secondary font-label text-[11px] font-bold uppercase tracking-[0.75px] whitespace-nowrap shrink-0">
                  {activeSlide.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-[30px] leading-[36px] lg:text-[40px] lg:leading-[46px] font-bold tracking-[-0.75px] text-white text-balance">
                {activeSlide.title}
              </h2>
              {activeSlide.subtitle && (
                <h3 className="font-headline text-[19px] leading-[25px] font-bold text-light-inverse-on-surface">
                  {activeSlide.subtitle}
                </h3>
              )}
              <p className="font-body text-[17px] leading-[27px] text-light-inverse-on-surface max-w-prose">
                {activeSlide.desc}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {activeSlide.ctaHref ? (
              <Link
                href={activeSlide.ctaHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-secondary text-light-on-secondary font-label text-[14px] font-bold transition-colors duration-150 hover:bg-light-secondary-container whitespace-nowrap shrink-0"
              >
                <span>{activeSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => openQuoteModal()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-secondary text-light-on-secondary font-label text-[14px] font-bold transition-colors duration-150 hover:bg-light-secondary-container whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{activeSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Slider Controls Bar */}
        <div className="mt-8 pt-6 border-t border-light-on-primary-container/25 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label={t.about.eyebrow}>
            {slides.map((slide, idx) => {
              const isActive = idx === index;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${idx + 1}: ${slide.title}`}
                  onClick={() => goTo(idx)}
                  className="py-2 flex items-center cursor-pointer"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-150 ${
                      isActive
                        ? 'w-12 bg-light-secondary'
                        : 'w-8 bg-light-on-primary-container/40 hover:bg-white'
                    }`}
                  />
                </button>
              );
            })}
            <span className="ml-2 font-mono text-[12px] font-medium text-light-inverse-on-surface tabular-nums">
              0{index + 1} / 0{totalSlides}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={t.hero.prev}
              onClick={() => goTo(index - 1)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-transparent text-white transition-colors duration-150 hover:bg-white/10 hover:text-light-inverse-on-surface cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={t.hero.next}
              onClick={() => goTo(index + 1)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-transparent text-white transition-colors duration-150 hover:bg-white/10 hover:text-light-inverse-on-surface cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
