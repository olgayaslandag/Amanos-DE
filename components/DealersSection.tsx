'use client';

import { ExternalLink, MapPin } from 'lucide-react';
import { DEALERS, type DealerLocation } from '@/lib/company';
import { useI18n } from '@/lib/i18n';

export default function DealersSection() {
  const { t } = useI18n();
  const germany = DEALERS.filter((d) => d.country === 'de');
  const netherlands = DEALERS.filter((d) => d.country === 'nl');

  const mapsUrl = (query: string) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

  const renderCard = (dealer: DealerLocation, layout: 'vertical' | 'horizontal' = 'vertical') => {
    const isShowroom = dealer.kind === 'showroom';
    const countryLabel = t.dealers.countries[dealer.country];
    const kindLabel = t.dealers.kinds[dealer.kind];

    if (layout === 'horizontal') {
      return (
        <article
          key={dealer.id}
          className={`bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 lg:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 ${
            isShowroom ? 'border-t-2 border-t-light-secondary' : ''
          }`}
        >
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
              {kindLabel} · {countryLabel}
            </span>
            <h4 className="font-headline text-[18px] leading-[24px] lg:text-[20px] lg:leading-[26px] font-bold text-light-on-surface">
              {dealer.name}
            </h4>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-8">
            {dealer.addresses.map((addr) => (
              <div key={addr.labelKey} className="flex flex-col gap-1">
                <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-on-surface-variant">
                  {t.dealers.addressLabels[addr.labelKey]}
                </span>
                <p className="flex items-start gap-2 font-body text-[14px] leading-[20px] text-light-on-surface">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-light-secondary" aria-hidden="true" />
                  <span>
                    {addr.street}, {countryLabel}
                  </span>
                </p>
                <a
                  href={mapsUrl(addr.mapsQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-6 inline-flex items-center gap-1 font-label text-[12px] font-bold text-light-secondary hover:underline self-start"
                >
                  <span>{t.dealers.mapsCta}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </article>
      );
    }

    return (
      <article
        key={dealer.id}
        className={`bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-5 ${
          isShowroom ? 'border-t-2 border-t-light-secondary' : ''
        }`}
      >
        <div className="flex flex-col gap-1.5">
          <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
            {kindLabel}
          </span>
          <h4 className="font-headline text-[18px] leading-[24px] font-bold text-light-on-surface">
            {dealer.name}
          </h4>
        </div>

        <div className="flex flex-col gap-4 pt-4 border-t border-light-outline-variant mt-auto">
          {dealer.addresses.map((addr, idx) => (
            <div
              key={addr.labelKey}
              className={`flex flex-col gap-1.5 ${
                idx > 0 ? 'pt-4 border-t border-light-outline-variant/70' : ''
              }`}
            >
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-on-surface-variant">
                {t.dealers.addressLabels[addr.labelKey]}
              </span>
              <p className="flex items-start gap-2 font-body text-[14px] leading-[20px] text-light-on-surface">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-light-secondary" aria-hidden="true" />
                <span>
                  {addr.street}, {countryLabel}
                </span>
              </p>
              <a
                href={mapsUrl(addr.mapsQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-6 inline-flex items-center gap-1 font-label text-[12px] font-bold text-light-secondary hover:underline self-start"
              >
                <span>{t.dealers.mapsCta}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </article>
    );
  };

  return (
    <section
      id="bayiler"
      className="bg-light-surface border-t border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-10">
        <div className="flex flex-col gap-1.5 max-w-2xl">
          <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
            {t.dealers.eyebrow}
          </span>
          <h2 className="font-headline text-[24px] leading-[30px] lg:text-[32px] lg:leading-[38px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
            {t.dealers.title}
          </h2>
          <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
            {t.dealers.desc}
          </p>
        </div>

        {/* Germany */}
        <div className="flex flex-col gap-4">
          <h3 className="font-label text-[12px] font-bold uppercase tracking-[0.75px] text-light-on-surface flex items-center gap-2.5">
            <span className="block w-6 h-0.5 bg-light-secondary" aria-hidden="true" />
            {t.dealers.countries.de}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {germany.map((dealer) => renderCard(dealer, 'vertical'))}
          </div>
        </div>

        {/* Netherlands */}
        <div className="flex flex-col gap-4">
          <h3 className="font-label text-[12px] font-bold uppercase tracking-[0.75px] text-light-on-surface flex items-center gap-2.5">
            <span className="block w-6 h-0.5 bg-light-secondary" aria-hidden="true" />
            {t.dealers.countries.nl}
          </h3>
          <div className="flex flex-col gap-6">
            {netherlands.map((dealer) => renderCard(dealer, 'horizontal'))}
          </div>
        </div>
      </div>
    </section>
  );
}
