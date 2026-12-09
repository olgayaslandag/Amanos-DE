'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { REFERENCES, ReferenceProject } from '@/lib/amanos-data';
import SafeImage from './SafeImage';

interface ReferencesSectionProps {
  onRequestQuote: (projectContext: string) => void;
}

type SectorFilter = 'alle' | 'privat' | 'gastronomie' | 'gewerbe';

const FILTER_OPTIONS: { id: SectorFilter; label: string }[] = [
  { id: 'alle', label: 'Alle Projekte' },
  { id: 'privat', label: 'Villen & Privat' },
  { id: 'gastronomie', label: 'Gastronomie & Hotel' },
  { id: 'gewerbe', label: 'Gewerbe & Solar' },
];

export default function ReferencesSection({ onRequestQuote }: ReferencesSectionProps) {
  const [filter, setFilter] = useState<SectorFilter>('alle');
  const [selectedRef, setSelectedRef] = useState<ReferenceProject | null>(null);

  const visibleProjects =
    filter === 'alle'
      ? REFERENCES
      : REFERENCES.filter((item) => item.sectorFilter === filter);

  return (
    <section
      id="referanslar"
      className="bg-light-surface-container-low border-t border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
              PROJEKTPORTFOLIO DEUTSCHLAND
            </span>
            <h2 className="font-headline text-[24px] leading-[30px] lg:text-[32px] lg:leading-[38px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
              Unsere Referenzen
            </h2>
            <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
              Ausgewählte Beispiele realisierter Amanos-Systeme in Privatresidenzen,
              Gastronomiebetrieben und gewerblichen Objekten.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div
              role="group"
              aria-label="Referenzen filtern"
              className="inline-flex items-center gap-1 p-1 bg-light-surface-container rounded-md border border-light-outline-variant"
            >
              {FILTER_OPTIONS.map((opt) => {
                const isActive = filter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFilter(opt.id)}
                    className={`px-3 py-1.5 rounded-sm font-label text-[12px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onRequestQuote('Referenzprojekt anfragen')}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-bold text-light-secondary hover:underline shrink-0 whitespace-nowrap cursor-pointer"
            >
              <span>Projekt anfragen</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {visibleProjects.map((project) => {
            const isExpanded = selectedRef?.id === project.id;
            return (
              <article
                key={project.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-light-primary-container">
                  <SafeImage
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="w-full h-full object-cover"
                    fallbackLabel={project.title}
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="font-mono text-[12px] font-medium text-light-secondary">
                      {project.meta}
                    </span>
                    <h3 className="font-headline text-[16px] leading-[24px] font-bold text-light-on-surface">
                      {project.title}
                    </h3>
                    <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
                      {project.desc}
                    </p>
                  </div>

                  {isExpanded && (
                    <div className="pt-3 border-t border-light-outline-variant/60 flex flex-col gap-1.5 text-[12px] font-mono text-light-on-surface-variant tabular-nums">
                      <div className="flex justify-between gap-2">
                        <span>Fläche:</span>
                        <span className="text-light-on-surface font-medium">{project.area}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span>Farbe:</span>
                        <span className="text-light-on-surface font-medium text-right">
                          {project.color}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span>Dauer:</span>
                        <span className="text-light-on-surface font-medium">
                          {project.duration}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                    <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-on-surface-variant">
                      {project.systemsTag}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedRef(isExpanded ? null : project)
                      }
                      className="font-label text-[12px] font-bold text-light-secondary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isExpanded ? 'Weniger' : 'Projektdaten'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
