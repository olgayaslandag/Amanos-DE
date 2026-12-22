'use client';

import { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ARCHITECTURAL_SYSTEMS,
  COMPLEMENTARY_SERIES,
  ComplementarySeries,
  ProductSystem,
} from '@/lib/amanos-data';
import SafeImage from './SafeImage';

interface ArchitecturalSectionProps {
  onSelectSystem: (system: ProductSystem) => void;
  onRequestQuote: (categoryLabel: string) => void;
  showComplementary: boolean;
  onToggleComplementary: () => void;
}

function TorosAtmosphericCard({
  series,
  onRequestQuote,
}: {
  series: ComplementarySeries;
  onRequestQuote: (categoryLabel: string) => void;
}) {
  const scenes = series.atmosphericScenes || [];
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (scenes.length <= 1 || isPaused || prefersReducedMotion) return;
    const interval = setInterval(() => {
      setActiveSceneIdx((prev) => (prev + 1) % scenes.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [scenes.length, isPaused, prefersReducedMotion]);

  const activeScene = scenes[activeSceneIdx];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full overflow-hidden border-t border-light-outline-variant bg-light-primary min-h-[460px] md:min-h-[540px] lg:min-h-[600px] flex flex-col justify-between"
    >
      {/* Dynamic AI-enriched atmospheric application backdrop (no standalone product image box) */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          {activeScene && (
            <motion.div
              key={activeScene.id}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.03 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 1, scale: 1.07 }
              }
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{
                opacity: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: 5.5, ease: 'easeOut' },
              }}
              className="absolute inset-0"
            >
              <SafeImage
                src={activeScene.image}
                alt={activeScene.alt}
                fill
                sizes="100vw"
                className={`w-full h-full object-cover ${activeScene.positionClass}`}
                fallbackLabel={series.name}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-r ${activeScene.overlayClass}`}
              />
            </motion.div>
          )}
        </AnimatePresence>
        {/* Subtle architectural louver light lines overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[repeating-linear-gradient(125deg,rgba(255,255,255,0.035)_0px,rgba(255,255,255,0.035)_1px,transparent_1px,transparent_18px)] pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-light-primary/50 via-transparent to-light-primary/75 pointer-events-none" />
      </div>

      {/* Inner aligned content wrapper */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 py-10 lg:py-12 flex-1 flex flex-col justify-between">
        {/* Scene Switcher anchored top-right */}
        <div className="flex justify-end">
          {scenes.length > 0 && (
            <div
              role="tablist"
              aria-label="Toros Anwendungsszenen"
              className="inline-flex items-center gap-1 p-1 rounded-sm bg-light-primary/70 border border-white/15 backdrop-blur-xs"
            >
              {scenes.map((scene, idx) => {
                const isActive = idx === activeSceneIdx;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSceneIdx(idx)}
                    className={`px-3 py-1.5 rounded-sm font-label text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-light-secondary text-white'
                        : 'text-light-inverse-on-surface hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {scene.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Vertically centered Toros heading & description */}
        <div className="flex-1 flex items-center py-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-light-inverse-on-surface uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-light-secondary" aria-hidden="true" />
              <span>{series.category} · Dynamische Anwendungsstimmungen</span>
            </div>
            <h4 className="font-headline text-[26px] leading-[32px] lg:text-[34px] lg:leading-[40px] font-bold text-white">
              {series.name}
            </h4>
            <p className="font-body text-[15px] leading-[22px] text-light-inverse-on-surface/95 max-w-xl">
              {series.summary}
            </p>
          </div>
        </div>

        {/* Bottom meta & CTA row */}
        <div className="pt-5 border-t border-white/25 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
            <span className="font-mono text-[12px] text-white/95 tabular-nums">
              {series.keySpec}
            </span>
            {activeScene && (
              <span className="font-body text-[13px] text-light-inverse-on-surface/90">
                — {activeScene.caption}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => onRequestQuote(series.name)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-sm bg-light-secondary text-white font-label text-[13px] font-bold hover:bg-light-secondary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Beratung &amp; Muster anfragen</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ArchitecturalSection({
  onSelectSystem,
  onRequestQuote,
  showComplementary,
  onToggleComplementary,
}: ArchitecturalSectionProps) {
  const imageComplementary = COMPLEMENTARY_SERIES.filter(
    (s) => !s.useAtmosphericShowcase
  );
  const atmosphericComplementary = COMPLEMENTARY_SERIES.filter(
    (s) => s.useAtmosphericShowcase
  );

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
                className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                  item.imageClass || 'object-center'
                }`}
                fallbackLabel={item.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-light-primary/75 via-light-primary/30 to-transparent" />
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
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {imageComplementary.map((series) => (
                <article
                  key={series.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between group"
                >
                  {series.image && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-light-primary-container">
                      <SafeImage
                        src={series.image}
                        alt={series.imageAlt || series.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                          series.imageClass || 'object-center'
                        }`}
                        fallbackLabel={series.name}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-light-primary/45 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-4 font-mono text-[11px] font-medium text-white uppercase tracking-wider">
                        {series.category}
                      </span>
                    </div>
                  )}
                  <div className="p-5 flex flex-col justify-between gap-3 flex-1">
                    <div className="flex flex-col gap-1">
                      {!series.image && (
                        <span className="font-mono text-[11px] font-medium text-light-secondary uppercase">
                          {series.category}
                        </span>
                      )}
                      <h4 className="font-headline text-[18px] font-bold text-light-on-surface">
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
                </article>
              ))}

            </div>
          )}
        </div>
      </div>

      {/* True full-width dynamic atmospheric showcase for Toros (no standalone product image) */}
      {showComplementary &&
        atmosphericComplementary.map((series) => (
          <TorosAtmosphericCard
            key={series.id}
            series={series}
            onRequestQuote={onRequestQuote}
          />
        ))}
    </section>
  );
}
