'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { type StaticImageData } from 'next/image';
import { localizeReferences } from '@/lib/amanos-data';
import { useI18n } from '@/lib/i18n';
import SafeImage from './SafeImage';
import { routesFor } from '@/lib/urls';

interface ReferencesSectionProps {
  onRequestQuote?: (projectContext: string) => void;
  showAll?: boolean;
}

export default function ReferencesSection({
  showAll = false,
}: ReferencesSectionProps) {
  const { t, lang } = useI18n();
  const r = routesFor(lang);
  const projects = localizeReferences(t);

  const photos = useMemo(() => {
    const seen = new Set<string>();
    const list: StaticImageData[] = [];
    const add = (img: StaticImageData) => {
      if (!img?.src || seen.has(img.src)) return;
      seen.add(img.src);
      list.push(img);
    };
    projects.forEach((p) => add(p.image));
    projects.forEach((p) => p.gallery.forEach((g) => add(g.image)));
    return showAll ? list : list.slice(0, 8);
  }, [projects, showAll]);

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const count = photos.length;

  const step = useCallback(
    (delta: number) => {
      setOpenIndex((prev) => (prev === null ? null : (prev + delta + count) % count));
    },
    [count]
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIndex(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIndex, step]);

  return (
    <section
      id="referanslar"
      className="bg-light-surface-container-low border-t border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        {!showAll && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                {t.referencesSection.eyebrow}
              </span>
              <h2 className="font-headline text-[24px] leading-[30px] lg:text-[32px] lg:leading-[38px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
                {t.referencesSection.title}
              </h2>
            </div>
            <Link
              href={r.references}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-bold text-light-secondary hover:underline shrink-0 whitespace-nowrap"
            >
              <span>{t.referencesSection.title}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setOpenIndex(idx)}
              aria-label={`${t.referencesSection.title} ${idx + 1}/${count}`}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-md border border-light-outline-variant bg-light-primary-container cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
            >
              <SafeImage
                src={img}
                alt={`${t.referencesSection.title} ${idx + 1}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                fallbackLabel=""
              />
            </button>
          ))}
        </div>
      </div>

      {openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.referencesSection.title}
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setOpenIndex(null)}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpenIndex(null)}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white cursor-pointer"
          >
            <X className="w-7 h-7" aria-hidden="true" />
          </button>

          {count > 1 && (
            <>
              <button
                type="button"
                aria-label={t.hero.prev}
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white cursor-pointer"
              >
                <ChevronLeft className="w-8 h-8" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={t.hero.next}
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white cursor-pointer"
              >
                <ChevronRight className="w-8 h-8" aria-hidden="true" />
              </button>
            </>
          )}

          <div
            className="relative w-full max-w-5xl h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={photos[openIndex]}
              alt={`${t.referencesSection.title} ${openIndex + 1}`}
              fill
              sizes="100vw"
              className="w-full h-full object-contain"
              fallbackLabel=""
            />
          </div>

          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[12px] text-white/75 tabular-nums">
            {openIndex + 1} / {count}
          </span>
        </div>
      )}
    </section>
  );
}
