'use client';

import { localizeSectors } from '@/lib/amanos-data';
import { useI18n } from '@/lib/i18n';

export default function SectorStrip() {
  const { t } = useI18n();
  const sectors = localizeSectors(t);
  return (
    <section
      id="sektorler"
      className="bg-light-surface-container-lowest border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sectors.map((sector, idx) => (
            <div key={sector.title} className="flex flex-col gap-1.5 pt-1">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="block w-6 h-0.5 bg-light-secondary" aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium text-light-secondary tabular-nums">
                  0{idx + 1}
                </span>
              </div>
              <h2 className="font-headline text-[16px] leading-[24px] font-bold text-light-on-surface">
                {sector.title}
              </h2>
              <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
                {sector.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
