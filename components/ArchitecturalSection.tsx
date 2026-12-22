'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ARCHITECTURAL_SYSTEMS, localizeSystems } from '@/lib/amanos-data';
import { useI18n } from '@/lib/i18n';
import SafeImage from './SafeImage';
import { routesFor } from '@/lib/urls';

interface ArchitecturalSectionProps {
  onRequestQuote: (categoryLabel: string) => void;
}

export default function ArchitecturalSection({ onRequestQuote }: ArchitecturalSectionProps) {
  const { t, lang } = useI18n();
  const r = routesFor(lang);
  const systems = localizeSystems(ARCHITECTURAL_SYSTEMS, t);

  return (
    <section
      id="mimari"
      className="bg-light-surface-container-low border-y border-light-outline-variant"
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
          <Link
            href={`${r.contact}?system=${encodeURIComponent(t.consultation.systemCatalog)}`}
            className="inline-flex items-center gap-1.5 font-label text-[14px] font-bold text-light-secondary hover:underline shrink-0 whitespace-nowrap cursor-pointer"
          >
            <span>{t.archSection.quoteCta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Architectural series */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {systems.map((item) => (
            <Link
              key={item.id}
              href={r.system(item.id)}
              className="text-left group relative overflow-hidden rounded-md border border-light-outline-variant bg-light-primary-container aspect-[4/3] flex flex-col justify-end p-5 transition-transform duration-200 ease-out hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
            >
              <SafeImage
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                fallbackLabel={item.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-light-primary/95 via-light-primary/85 to-light-primary/20" />
              <div className="relative z-10 flex flex-col gap-1">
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

      </div>
    </section>
  );
}
