'use client';

import type { StaticImageData } from 'next/image';
import { useI18n } from '@/lib/i18n';
import SafeImage from './SafeImage';

interface PageHeroProps {
  image: StaticImageData;
  imageAlt: string;
  eyebrow: string;
  title: string;
  desc?: string;
}

/**
 * Full-bleed image hero for sub-pages. The transparent site header overlays
 * the image (same as the home page), so every route opens with a visual.
 */
export default function PageHero({ image, imageAlt, eyebrow, title, desc }: PageHeroProps) {
  const { t } = useI18n();

  return (
    <section className="relative h-[62vh] min-h-[420px] bg-light-primary-container overflow-hidden">
      <SafeImage
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="w-full h-full object-cover"
        fallbackLabel={title}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-light-primary/85 via-light-primary/40 to-light-primary/10" />
      <div className="absolute inset-x-0 bottom-0 drop-shadow-[0_1px_3px_rgba(4,9,17,0.5)]">
        <div className="max-w-7xl mx-auto px-6 pb-12 pt-28">
          <span className="inline-flex items-center gap-2.5 font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-inverse-on-surface">
            <span className="block w-6 h-0.5 bg-light-secondary" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="mt-3 font-headline text-[32px] leading-[40px] lg:text-[48px] lg:leading-[56px] font-bold tracking-[-0.5px] text-white text-balance max-w-3xl">
            {title}
          </h1>
          {desc && (
            <p className="mt-3 max-w-2xl font-body text-[16px] leading-[24px] text-light-on-primary-container">
              {desc}
            </p>
          )}
          <span className="sr-only">{t.systemPage.home}</span>
        </div>
      </div>
    </section>
  );
}
