'use client';

import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  ARCHITECTURAL_SYSTEMS,
  COMPLEMENTARY_SERIES,
  ProductSystem,
} from '@/lib/amanos-data';
import SafeImage from './SafeImage';

interface ArchitecturalSectionProps {
  onSelectSystem: (system: ProductSystem) => void;
  onRequestQuote: (categoryLabel: string) => void;
  showComplementary: boolean;
  onToggleComplementary: () => void;
}

export default function ArchitecturalSection({
  onSelectSystem,
  onRequestQuote,
  showComplementary,
  onToggleComplementary,
}: ArchitecturalSectionProps) {
  return (
    <section
      id="mimari"
      className="bg-light-surface-container-low border-y border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
              HOHE WÄRMEDÄMMUNG &amp; ÄSTHETIK
            </span>
            <h2 className="font-headline text-[24px] leading-[30px] lg:text-[32px] lg:leading-[38px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
              Architektursysteme
            </h2>
            <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
              Tür-, Fenster-, Schiebe- und Fassadensysteme mit maximaler Transparenz,
              schlanken Profilansichten und herausragender Wärme- und Schalldämmung.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRequestQuote('Katalog & Preisliste (Architektursysteme)')}
            className="inline-flex items-center gap-1.5 font-label text-[14px] font-bold text-light-secondary hover:underline shrink-0 whitespace-nowrap cursor-pointer"
          >
            <span>Katalog &amp; Preis anfordern</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Top 4 Visual Architectural Series */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ARCHITECTURAL_SYSTEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSystem(item)}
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
            </button>
          ))}
        </div>

        {/* Complementary Series Toggle & Panel (Ural, Bromo, Ida & Toros) */}
        <div className="mt-8 pt-6 border-t border-light-outline-variant/70">
          <button
            type="button"
            onClick={onToggleComplementary}
            aria-expanded={showComplementary}
            className="inline-flex items-center gap-2 font-label text-[14px] font-bold text-light-on-surface hover:text-light-secondary transition-colors cursor-pointer"
          >
            <span>Ergänzende Architekturserien: Ural, Bromo, Ida &amp; Toros</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-150 ${
                showComplementary ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {showComplementary && (
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {COMPLEMENTARY_SERIES.map((series) => (
                <div
                  key={series.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col justify-between gap-3"
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[11px] font-medium text-light-secondary uppercase">
                      {series.category}
                    </span>
                    <h4 className="font-headline text-[16px] font-bold text-light-on-surface">
                      {series.name}
                    </h4>
                    <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
                      {series.summary}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-light-outline-variant/60 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                      {series.keySpec}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRequestQuote(series.name)}
                      className="font-label text-[12px] font-bold text-light-secondary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Anfragen
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
