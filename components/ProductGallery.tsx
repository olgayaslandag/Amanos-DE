'use client';

import { useCallback, useEffect, useState } from 'react';
import { type StaticImageData } from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import SafeImage from './SafeImage';

export default function ProductGallery({
  images,
  title,
  label,
  variant = 'contain',
  enhanced = false,
}: {
  images: StaticImageData[];
  title: string;
  label: string;
  variant?: 'cover' | 'contain';
  enhanced?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const count = images.length;

  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + count) % count)),
    [count],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, step]);

  if (count === 0) return null;

  const isCover = variant === 'cover';
  const imgClass = isCover
    ? `w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105${
        enhanced ? ' brightness-[1.03] contrast-[1.06] saturate-[1.12]' : ''
      }`
    : 'w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-105';

  return (
    <section className="max-w-7xl mx-auto px-6 py-14">
      <h2 className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">{label}</h2>
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((img, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`${title} ${i + 1}/${count}`}
            className={`group relative aspect-[4/3] overflow-hidden rounded-md border border-light-outline-variant cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary ${
              isCover ? 'bg-light-primary-container' : 'bg-white'
            }`}
          >
            <SafeImage
              src={img}
              alt={`${title} ${i + 1}`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={imgClass}
              fallbackLabel={title}
            />
            {isCover && enhanced && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-light-primary/20 via-transparent to-amber-200/10"
              />
            )}
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(null)}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white cursor-pointer"
          >
            <X className="w-7 h-7" aria-hidden="true" />
          </button>
          {count > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous"
                onClick={(e) => { e.stopPropagation(); step(-1); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white cursor-pointer"
              >
                <ChevronLeft className="w-9 h-9" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={(e) => { e.stopPropagation(); step(1); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white cursor-pointer"
              >
                <ChevronRight className="w-9 h-9" aria-hidden="true" />
              </button>
            </>
          )}
          <div
            className={`relative w-full max-w-5xl aspect-[4/3] rounded-md overflow-hidden ${
              isCover ? 'bg-light-primary-container' : 'bg-white'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={images[open]}
              alt={`${title} ${open + 1}`}
              fill
              sizes="90vw"
              className={`w-full h-full ${
                isCover
                  ? `object-cover${enhanced ? ' brightness-[1.03] contrast-[1.06] saturate-[1.12]' : ''}`
                  : 'object-contain'
              }`}
              fallbackLabel={title}
            />
          </div>
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[12px] text-white/80 tabular-nums">
            {open + 1} / {count}
          </span>
        </div>
      )}
    </section>
  );
}
