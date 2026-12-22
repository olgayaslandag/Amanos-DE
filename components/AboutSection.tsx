'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import SafeImage from './SafeImage';
import { routesFor } from '@/lib/urls';
import aboutImg from '@/src/assets/images/ida_office_partition_1797949730753.jpg';
import qualityImg from '@/src/assets/images/hekla_bromo_facade_1797936611665.jpg';
import engineeringImg from '@/src/assets/images/tornado_pergola_poolside_1797949729898.jpg';

interface AboutSectionProps {
  onRequestQuote: (context: string) => void;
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
      ctaHref: r.contact,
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
      image: engineeringImg,
      imageAlt: t.about.carousel.items[0].title,
    },
    {
      id: 'norm',
      eyebrow: t.about.carousel.eyebrow,
      title: t.about.carousel.items[1].title,
      subtitle: undefined,
      desc: t.about.carousel.items[1].desc,
      ctaLabel: t.about.cta,
      ctaHref: r.contact,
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
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, totalSlides]);

  return (
    <section
      id="hakkimizda"
      className="bg-light-primary text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="flex flex-col gap-6">
            <div className="min-h-[260px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col gap-4"
                >
                  <span className="inline-flex items-center gap-2.5 font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                    <span className="block w-6 h-0.5 bg-light-secondary" aria-hidden="true" />
                    {activeSlide.eyebrow}
                  </span>
                  <h2 className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[42px] font-bold tracking-[-0.75px] text-white text-balance">
                    {activeSlide.title}
                  </h2>
                  {activeSlide.subtitle && (
                    <h3 className="font-headline text-[19px] leading-[25px] font-bold text-light-inverse-on-surface">
                      {activeSlide.subtitle}
                    </h3>
                  )}
                  <p className="font-body text-[16px] leading-[26px] text-white max-w-xl">
                    {activeSlide.desc}
                  </p>
                  <Link
                    href={activeSlide.ctaHref}
                    className="mt-2 inline-flex items-center gap-2 self-start px-5 py-3 rounded-sm bg-light-secondary text-white font-label text-[14px] font-bold hover:bg-light-secondary-container transition-colors"
                  >
                    <span>{activeSlide.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel controls */}
            <div className="pt-5 border-t border-white/15 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2" role="tablist" aria-label={t.about.eyebrow}>
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === index}
                    aria-label={`${idx + 1}: ${slide.title}`}
                    onClick={() => goTo(idx)}
                    className="py-2 flex items-center cursor-pointer"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-150 ${
                        idx === index
                          ? 'w-12 bg-light-secondary'
                          : 'w-8 bg-white/30 hover:bg-white'
                      }`}
                    />
                  </button>
                ))}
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

          <div className="relative overflow-hidden rounded-md aspect-[4/3] bg-light-primary-container">
            {slides.map((slide, idx) => {
              const isActive = idx === index;
              return (
                <motion.div
                  key={slide.id}
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    scale: prefersReducedMotion ? 1 : isActive ? 1 : 1.03,
                  }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`absolute inset-0 ${isActive ? 'z-10' : 'z-0 pointer-events-none'}`}
                >
                  <SafeImage
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="w-full h-full object-cover"
                    fallbackLabel={slide.eyebrow}
                  />
                </motion.div>
              );
            })}
            <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-tr from-light-primary/60 via-transparent to-transparent" />
            <span
              className="absolute top-4 left-4 z-20 block w-10 h-0.5 bg-light-secondary"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
