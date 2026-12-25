'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useI18n } from '@/lib/i18n';
import { routesFor } from '@/lib/urls';
import { I18nProvider } from '@/lib/i18n';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import CookieConsent from './CookieConsent';
import SafeImage from './SafeImage';
import { type StaticImageData } from 'next/image';

import heroAboutImg from '@/src/assets/images/hekla_bromo_facade_1797936611665.jpg';
import aboutHospitalImg from '@/src/assets/images/references/iletisim-hero.avif';
import aboutSkylightImg from '@/src/assets/images/ural_skylight_system_1798188001629.jpg';

export default function AboutPage() {
  return (
    <I18nProvider>
      <Header variant="transparent" />
      <AboutCarousel />
      <Footer />
      <WhatsAppButton />
      <CookieConsent />
    </I18nProvider>
  );
}

interface CarouselSlide {
  id: string;
  eyebrow: string;
  title: string;
  desc: string;
}

function AboutCarousel() {
  const { t, lang } = useI18n();
  const r = routesFor(lang);
  const items = t.about.carousel.items as CarouselSlide[];

  const slides: { item: CarouselSlide; image: StaticImageData }[] = [
    {
      item: {
        id: 'about-intro',
        eyebrow: t.about.eyebrow,
        title: t.about.title,
        desc: t.about.intro,
      },
      image: heroAboutImg,
    },
    {
      item: {
        id: items[0].id,
        eyebrow: t.about.carousel.eyebrow,
        title: items[0].title,
        desc: items[0].desc,
      },
      image: aboutHospitalImg,
    },
    {
      item: {
        id: items[1].id,
        eyebrow: t.about.carousel.eyebrow,
        title: items[1].title,
        desc: items[1].desc,
      },
      image: aboutSkylightImg,
    },
  ];

  const totalSlides = slides.length;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeSlide = slides[currentSlide];
  const activeItem = activeSlide.item;

  const goToSlide = (index: number) => {
    setCurrentSlide(((index % totalSlides) + totalSlides) % totalSlides);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 6500);
    return () => clearInterval(timer);
  }, [isPaused, totalSlides]);

  return (
    <section
      aria-label={t.about.carousel.eyebrow}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative bg-light-primary-container overflow-hidden min-h-screen min-h-[760px] flex flex-col justify-end"
    >
      {/* Slides */}
      <div className="absolute inset-0">
        {slides.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <motion.div
              key={slide.item.id}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1 : 1.02,
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className={`absolute inset-0 ${isActive ? 'z-10' : 'z-0 pointer-events-none'}`}
            >
              <SafeImage
                src={slide.image}
                alt={slide.item.title}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="w-full h-full object-cover"
                fallbackLabel={slide.item.eyebrow}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-light-primary/65 via-light-primary/35 to-light-primary/85" />
            </motion.div>
          );
        })}
      </div>

      {/* Slide Content Overlay */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 pb-16 pt-36">
        <div className="max-w-2xl flex flex-col gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-4"
            >
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-sm bg-light-secondary text-light-on-secondary font-label text-[11px] font-bold uppercase tracking-[0.75px] whitespace-nowrap shrink-0">
                  {activeItem.eyebrow}
                </span>
              </div>

              <h1 className="font-display text-[32px] leading-[38px] lg:text-[40px] lg:leading-[46px] font-bold tracking-[-0.75px] text-white text-balance">
                {activeItem.title}
              </h1>

              <p className="font-body text-[18px] leading-[28px] text-white max-w-prose">
                {activeItem.desc}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href={r.contact}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-secondary text-light-on-secondary font-label text-[14px] font-bold transition-colors duration-150 hover:bg-light-secondary-container whitespace-nowrap shrink-0"
            >
              <span>{t.about.cta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Slider Controls Bar */}
          <div className="mt-8 pt-6 border-t border-light-on-primary-container/25 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label={t.about.carousel.eyebrow}>
              {slides.map((slide, idx) => {
                const isActive = idx === currentSlide;
                return (
                  <button
                    key={slide.item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Folie ${idx + 1}: ${slide.item.eyebrow}`}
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
              <span className="ml-2 font-mono text-[12px] font-medium text-light-on-surface tabular-nums">
                0{currentSlide + 1} / 0{totalSlides}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={t.about.carousel.eyebrow + ', vorherige Folie'}
                onClick={() => goToSlide(currentSlide - 1)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-transparent text-white transition-colors duration-150 hover:bg-white/10 hover:text-light-inverse-on-surface cursor-pointer"
              >
                <ArrowLeft className="w-6 h-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={t.about.carousel.eyebrow + ', nächste Folie'}
                onClick={() => goToSlide(currentSlide + 1)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-transparent text-white transition-colors duration-150 hover:bg-white/10 hover:text-light-inverse-on-surface cursor-pointer"
              >
                <ArrowRight className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
