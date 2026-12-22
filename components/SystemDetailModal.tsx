'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X, Check, ArrowRight } from 'lucide-react';
import { ProductSystem } from '@/lib/amanos-data';
import SafeImage from './SafeImage';

interface SystemDetailModalProps {
  system: ProductSystem | null;
  onClose: () => void;
  onRequestQuote: (systemTitle: string) => void;
}

export default function SystemDetailModal({
  system,
  onClose,
  onRequestQuote,
}: SystemDetailModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [gallerySelection, setGallerySelection] = useState<{
    systemId: string;
    idx: number;
  }>({ systemId: '', idx: 0 });

  const activeGalleryIdx =
    system && gallerySelection.systemId === system.id ? gallerySelection.idx : 0;

  useEffect(() => {
    if (!system) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [system, onClose]);

  const gallery =
    system?.gallery && system.gallery.length > 0
      ? system.gallery
      : system
      ? [
          {
            image: system.image,
            alt: system.alt,
            label: 'Systemansicht',
            imageClass: system.imageClass,
          },
        ]
      : [];

  const activeItem = gallery[activeGalleryIdx] || gallery[0];

  return (
    <AnimatePresence>
      {system && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="system-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-light-primary/75 backdrop-blur-xs"
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 8, scale: 0.99 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-md shadow-2xl grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Left Image Column with Diversified Gallery Switcher */}
            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-light-primary-container overflow-hidden flex flex-col justify-end">
              {activeItem && (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${system.id}-${activeGalleryIdx}`}
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="absolute inset-0"
                  >
                    <SafeImage
                      src={activeItem.image}
                      alt={activeItem.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className={`w-full h-full object-cover ${
                        activeItem.imageClass || 'object-center'
                      }`}
                      fallbackLabel={system.title}
                    />
                  </motion.div>
                </AnimatePresence>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-light-primary/70 via-light-primary/10 to-transparent pointer-events-none" />
              <div className="relative z-10 p-5 flex flex-col gap-3">
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-sm bg-light-secondary text-white font-label text-[11px] font-bold uppercase tracking-wider mb-1.5">
                    {system.kicker}
                  </span>
                  <p className="font-headline text-[22px] font-bold text-white">
                    {system.title}
                  </p>
                </div>

                {gallery.length > 1 && (
                  <div
                    role="tablist"
                    aria-label="Anwendungsansichten"
                    className="flex flex-wrap gap-1.5"
                  >
                    {gallery.map((g, idx) => {
                      const isActive = idx === activeGalleryIdx;
                      return (
                        <button
                          key={g.label}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() =>
                            setGallerySelection({ systemId: system.id, idx })
                          }
                          className={`px-2.5 py-1 rounded-sm font-label text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                            isActive
                              ? 'bg-white text-light-primary'
                              : 'bg-light-primary/65 text-white/90 border border-white/20 hover:bg-light-primary/90'
                          }`}
                        >
                          {g.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Right Spec Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[11px] font-medium text-light-secondary uppercase tracking-wider">
                      TECHNISCHE SPEZIFIKATION
                    </span>
                    <h2
                      id="system-modal-title"
                      className="font-headline text-[24px] leading-[30px] font-bold text-light-on-surface mt-1"
                    >
                      {system.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    aria-label="Details schließen"
                    onClick={onClose}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low transition-colors shrink-0 cursor-pointer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
                  {system.fullDesc}
                </p>

                {/* Technical Specs Table */}
                <div className="border border-light-outline-variant rounded-sm divide-y divide-light-outline-variant/60">
                  {system.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="px-4 py-2.5 flex items-center justify-between gap-4 text-[13px]"
                    >
                      <span className="font-body text-light-on-surface-variant">
                        {spec.label}
                      </span>
                      <span className="font-mono font-medium text-light-on-surface text-right tabular-nums">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* System Highlights */}
                <ul className="flex flex-col gap-2">
                  {system.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 font-body text-[13px] leading-[18px] text-light-on-surface"
                    >
                      <Check
                        className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-sm border border-light-outline-variant font-label text-[13px] font-bold text-light-on-surface hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  Zurück zur Übersicht
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = system.title;
                    onClose();
                    onRequestQuote(title);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-light-secondary text-white font-label text-[14px] font-bold hover:bg-light-secondary-container transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Angebot für {system.title} anfordern</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
