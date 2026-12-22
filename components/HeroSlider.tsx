'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { localizeHeroSlides } from '@/lib/amanos-data';
import { useI18n } from '@/lib/i18n';
import SafeImage from './SafeImage';
import { routesFor } from '@/lib/urls';

export default function HeroSlider() {
  const { t, lang } = useI18n();
  const r = routesFor(lang);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const HERO_SLIDES = localizeHeroSlides(t);
  const totalSlides = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[currentSlide];

  const goToSlide = useCallback(
    (index: number) => {
      setCurrentSlide(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 6500);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, totalSlides]);

  return (
    <section
      aria-label={t.hero.aria}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative bg-light-primary-container overflow-hidden min-h-screen min-h-[760px] flex flex-col justify-end"
    >
      {/* Slides Container */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <motion.div
              key={slide.id}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: prefersReducedMotion ? 1 : isActive ? 1 : 1.02,
              }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              className={`absolute inset-0 ${
                isActive ? 'z-10' : 'z-0 pointer-events-none'
              }`}
            >
              <SafeImage
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="w-full h-full object-cover"
                fallbackLabel={slide.eyebrow}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-light-primary/70 via-light-primary/40 to-light-primary/95" />
            </motion.div>
          );
        })}
      </div>

      {/* Slide Content Overlay */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 pb-16 pt-36">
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

              <h1 className="font-display text-[32px] leading-[38px] lg:text-[40px] lg:leading-[46px] font-bold tracking-[-0.75px] text-white text-balance">
                {activeSlide.title}
              </h1>

              <p className="font-body text-[18px] leading-[28px] text-light-inverse-on-surface max-w-prose">
                {activeSlide.desc}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href={r.system(activeSlide.systemId)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-secondary text-light-on-secondary font-label text-[14px] font-bold transition-colors duration-150 hover:bg-light-secondary-container whitespace-nowrap shrink-0"
            >
              <span>{t.hero.details}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href={activeSlide.targetSection === '#outdoor' ? r.outdoor : r.architectural}
              className="inline-flex items-center justify-center px-5 py-3 rounded-sm border border-white/25 bg-white/5 text-white font-label text-[14px] font-bold transition-colors duration-150 hover:bg-white/15 whitespace-nowrap shrink-0"
            >
              {t.hero.overview}
            </Link>
          </div>
        </div>

        {/* Slider Controls Bar */}
        <div className="mt-8 pt-6 border-t border-light-on-primary-container/25 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label={t.hero.tabsAria}>
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === currentSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${t.hero.slide} ${idx + 1}: ${slide.eyebrow}`}
                  onClick={() => goToSlide(idx)}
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
              0{currentSlide + 1} / 0{totalSlides}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={t.hero.prev}
              onClick={() => goToSlide(currentSlide - 1)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-transparent text-white transition-colors duration-150 hover:bg-white/10 hover:text-light-inverse-on-surface cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={t.hero.next}
              onClick={() => goToSlide(currentSlide + 1)}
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
