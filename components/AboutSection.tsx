'use client';

import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import Link from 'next/link';
import SafeImage from './SafeImage';
import { routesFor } from '@/lib/urls';
import aboutImg from '@/src/assets/images/artos_sliding_1796828832949.avif';

interface AboutSectionProps {
  onRequestQuote: (context: string) => void;
}

export default function AboutSection(_props: AboutSectionProps) {
  const { t, lang } = useI18n();
  const r = routesFor(lang);
  const items = t.about.carousel.items;
  const [index, setIndex] = useState(0);
  const activeItem = items[index];
  const goTo = (i: number) => setIndex(((i % items.length) + items.length) % items.length);

  return (
    <section id="hakkimizda" className="bg-light-primary text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="flex flex-col gap-4">
            <span className="inline-flex items-center gap-2.5 font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
              <span className="block w-6 h-0.5 bg-light-secondary" aria-hidden="true" />
              {t.about.eyebrow}
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[42px] font-bold tracking-[-0.75px] text-white text-balance">
              {t.about.title}
            </h2>
            <p className="font-body text-[16px] leading-[26px] text-white max-w-xl">
              {t.about.intro}
            </p>
            <Link
              href={r.about}
              className="mt-2 inline-flex items-center gap-2 self-start px-5 py-3 rounded-sm bg-light-secondary text-white font-label text-[14px] font-bold hover:bg-light-secondary-container transition-colors"
            >
              <span>{t.about.cta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            {/* Strengths carousel — same layout, 3 rotating items */}
            <div className="mt-4 border-t border-white/15 pt-5 flex flex-col gap-3">
              <span className="inline-flex items-center gap-2.5 font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                <span className="block w-6 h-0.5 bg-light-secondary" aria-hidden="true" />
                {t.about.carousel.eyebrow}
              </span>
              <h3 className="font-headline text-[20px] leading-[26px] font-bold text-white">
                {t.about.carousel.title}
              </h3>
              <div key={activeItem.id} className="min-h-[108px]">
                <p className="font-headline text-[18px] leading-[24px] font-bold text-white">
                  {activeItem.title}
                </p>
                <p className="mt-1.5 font-body text-[15px] leading-[23px] text-white max-w-xl">
                  {activeItem.desc}
                </p>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2" role="tablist" aria-label={t.about.carousel.title}>
                  {items.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === index}
                      aria-label={`${idx + 1}: ${item.title}`}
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
                    0{index + 1} / 0{items.length}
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
          </div>

          <div className="relative overflow-hidden rounded-md aspect-[4/3] bg-light-primary-container">
            <SafeImage
              src={aboutImg}
              alt={t.about.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full h-full object-cover"
              fallbackLabel={t.about.eyebrow}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-light-primary/60 via-transparent to-transparent" />
            <span
              className="absolute top-4 left-4 block w-10 h-0.5 bg-light-secondary"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
