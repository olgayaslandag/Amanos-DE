'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { I18nProvider, useI18n } from '@/lib/i18n';
import { routesFor } from '@/lib/urls';
import {
  OUTDOOR_SYSTEMS,
  ARCHITECTURAL_SYSTEMS,
  localizeSystems,
  type ProductSystem,
} from '@/lib/amanos-data';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import CookieConsent from './CookieConsent';
import PageHero from './PageHero';
import SafeImage from './SafeImage';
import ReferencePhotoGrid from './ReferencePhotoGrid';
import { REFERENCE_PHOTOS, referenceGridItems, type ReferencePhoto } from '@/lib/reference-photos';
import { openQuoteModal } from './QuoteModal';
import heroOutdoorImg from '@/src/assets/images/tornado_solar_veranda_1798187998583.jpg';
import heroArchImg from '@/src/assets/images/artos_ida_sliding_1797936608873.jpg';

export default function OutdoorPage() {
  return (
    <I18nProvider>
      <SystemsOverviewContent category="outdoor" />
    </I18nProvider>
  );
}

export function ArchitecturalPage() {
  return (
    <I18nProvider>
      <SystemsOverviewContent category="architectural" />
    </I18nProvider>
  );
}

function SystemsOverviewContent({ category }: { category: 'outdoor' | 'architectural' }) {
  const { t, lang } = useI18n();
  const r = routesFor(lang);
  const isOutdoor = category === 'outdoor';
  const systems = localizeSystems(isOutdoor ? OUTDOOR_SYSTEMS : ARCHITECTURAL_SYSTEMS, t);
  const section = isOutdoor ? t.outdoorSection : t.archSection;
  const categoryIds = new Set<string>(systems.map((s) => s.id));
  // One lead photo per reference project that features a system of this category.
  const referencePhotos = REFERENCE_PHOTOS.filter(
    (p, i, all) =>
      p.systems.some((id) => categoryIds.has(id)) && all.findIndex((q) => q.project === p.project) === i
  ) satisfies ReferencePhoto[];

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header variant="transparent" />

      <main className="flex-1">
        <PageHero
          image={isOutdoor ? heroOutdoorImg : heroArchImg}
          imageAlt={section.title}
          eyebrow={section.eyebrow}
          title={section.title}
          desc={section.desc}
        />

        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex items-center justify-end mb-8">
            <button
              type="button"
              onClick={() =>
                openQuoteModal({
                  system: isOutdoor ? t.consultation.systemGeneral : t.consultation.systemCatalog,
                })
              }
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-bold text-light-secondary hover:underline shrink-0 whitespace-nowrap cursor-pointer"
            >
              <span>{section.quoteCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {systems.map((item) => (
              <SystemCard key={item.id} item={item} href={r.system(item.id)} />
            ))}
          </div>
        </section>

        {referencePhotos.length > 0 && (
          <section className="bg-light-surface-container-low border-t border-light-outline-variant">
            <div className="max-w-7xl mx-auto px-6 py-16">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <div className="flex flex-col gap-1.5 max-w-2xl">
                  <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                    {t.referencesSection.eyebrow}
                  </span>
                  <h2 className="font-headline text-[24px] leading-[30px] lg:text-[32px] lg:leading-[38px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
                    {t.systemPage.references}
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
              <ReferencePhotoGrid items={referenceGridItems(referencePhotos, t)} filterable />
            </div>
          </section>
        )}
      </main>

      <Footer />
      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}

function SystemCard({ item, href }: { item: ProductSystem; href: string }) {
  return (
    <Link
      href={href}
      className="text-left group relative overflow-hidden rounded-md border border-light-outline-variant bg-light-primary-container aspect-[4/3] flex flex-col justify-end p-6 transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
    >
      <SafeImage
        src={item.image}
        alt={item.alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        fallbackLabel={item.title}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-light-primary/80 via-light-primary/45 to-transparent" />
      <div className="relative z-10 flex flex-col gap-1 drop-shadow-[0_1px_2px_rgba(4,9,17,0.55)]">
        <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-inverse-on-surface">
          {item.group} · {item.kicker}
        </span>
        <h3 className="font-headline text-[24px] leading-[30px] font-bold tracking-[-0.25px] text-white">
          {item.title}
        </h3>
        <p className="font-body text-[13px] leading-[18px] text-light-on-primary-container">
          {item.shortDesc}
        </p>
      </div>
    </Link>
  );
}
