'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { type StaticImageData } from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SERIES_IDS } from '@/lib/amanos-data';
import { useI18n } from '@/lib/i18n';
import { routesFor } from '@/lib/urls';
import { cn } from '@/lib/utils';
import SafeImage from './SafeImage';

export interface ReferenceGridItem {
  image: StaticImageData;
  caption: string;
  /** Series ids shown in the photo; empty for legacy project images. */
  systems: readonly string[];
}

const seriesName = (id: string) => id.charAt(0).toUpperCase() + id.slice(1);

export default function ReferencePhotoGrid({
  items,
  filterable = false,
  className,
}: {
  items: ReferenceGridItem[];
  /** Show system filter chips above the grid. */
  filterable?: boolean;
  className?: string;
}) {
  const { t, lang } = useI18n();
  const r = routesFor(lang);
  const [filter, setFilter] = useState<string | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filters = useMemo(() => {
    const present = new Set(items.flatMap((i) => i.systems));
    return SERIES_IDS.filter((id) => present.has(id));
  }, [items]);

  const visible = useMemo(
    () => (filter ? items.filter((i) => i.systems.includes(filter)) : items),
    [items, filter]
  );
  const count = visible.length;

  const step = useCallback(
    (delta: number) => setOpenIndex((prev) => (prev === null ? null : (prev + delta + count) % count)),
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

  const current = openIndex !== null ? visible[openIndex] : undefined;

  const chip = (active: boolean) =>
    cn(
      'px-3.5 py-1.5 rounded-full border font-label text-[12px] font-bold transition-colors cursor-pointer',
      active
        ? 'bg-light-secondary border-light-secondary text-light-on-secondary'
        : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:border-light-secondary'
    );

  return (
    <div className={className}>
      {filterable && filters.length > 1 && (
        <div role="group" aria-label={t.referencePhotos.filterAria} className="mb-6 flex flex-wrap gap-2">
          <button type="button" aria-pressed={filter === null} onClick={() => setFilter(null)} className={chip(filter === null)}>
            {t.referencePhotos.all}
          </button>
          {filters.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={chip(filter === id)}
            >
              {seriesName(id)}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {visible.map((item, idx) => (
          <button
            key={item.image.src}
            type="button"
            onClick={() => setOpenIndex(idx)}
            aria-label={`${item.caption} (${idx + 1}/${count})`}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-md border border-light-outline-variant bg-light-primary-container cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
          >
            <SafeImage
              src={item.image}
              alt={item.caption}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              fallbackLabel=""
            />
            {item.systems.length > 0 && (
              <span className="absolute left-2 bottom-2 px-2 py-0.5 rounded-sm bg-light-primary/75 font-label text-[10px] font-bold uppercase tracking-[0.75px] text-white">
                {item.systems.map(seriesName).join(' + ')}
              </span>
            )}
          </button>
        ))}
      </div>

      {current && openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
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
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 text-white/80 hover:text-white cursor-pointer"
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
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 text-white/80 hover:text-white cursor-pointer"
              >
                <ChevronRight className="w-8 h-8" aria-hidden="true" />
              </button>
            </>
          )}

          <figure className="flex flex-col items-center gap-3 w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative w-full h-[72vh]">
              <SafeImage
                src={current.image}
                alt={current.caption}
                fill
                sizes="100vw"
                className="w-full h-full object-contain"
                fallbackLabel=""
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center">
              <span className="font-body text-[14px] text-white/90">{current.caption}</span>
              {current.systems.map((id) => (
                <Link
                  key={id}
                  href={r.system(id)}
                  className="inline-flex items-center gap-1 font-label text-[12px] font-bold text-white hover:underline"
                >
                  {seriesName(id)} · {t.referencePhotos.viewSystem}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              ))}
              <span className="font-mono text-[12px] text-white/60 tabular-nums">
                {openIndex + 1} / {count}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
