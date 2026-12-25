'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HOME_REFERENCE_PHOTOS, REFERENCE_PHOTOS, referenceGridItems } from '@/lib/reference-photos';
import { useI18n } from '@/lib/i18n';
import ReferencePhotoGrid, { type ReferenceGridItem } from './ReferencePhotoGrid';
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

  const items = useMemo<ReferenceGridItem[]>(
    () => referenceGridItems(showAll ? REFERENCE_PHOTOS : HOME_REFERENCE_PHOTOS, t),
    [showAll, t]
  );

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

        <ReferencePhotoGrid items={items} filterable={showAll} />
      </div>
    </section>
  );
}
