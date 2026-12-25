'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { I18nProvider, useI18n } from '@/lib/i18n';
import { routesFor } from '@/lib/urls';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import CookieConsent from './CookieConsent';
import PageHero from './PageHero';
import SafeImage from './SafeImage';
import { openQuoteModal } from './QuoteModal';
import type { StaticImageData } from 'next/image';
import heroSectorsImg from '@/src/assets/images/hekla_bromo_facade_1797936611665.jpg';
import residentialImg from '@/src/assets/images/amber_veranda_new_1797936610622.jpg';
import hospitalityImg from '@/src/assets/images/logan_vertical_glass_1797936611715.jpg';
import commercialImg from '@/src/assets/images/ida_office_partition_1797949730753.jpg';
import architecturalImg from '@/src/assets/images/nepal_bifold_doors_1797936609806.jpg';

const SECTOR_IMAGES: StaticImageData[] = [residentialImg, hospitalityImg, commercialImg, architecturalImg];

export default function SectorsPage() {
  return (
    <I18nProvider>
      <SectorsPageContent />
    </I18nProvider>
  );
}

function SectorsPageContent() {
  const { t, lang } = useI18n();
  const r = routesFor(lang);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header variant="transparent" />

      <main className="flex-1">
        <PageHero
          image={heroSectorsImg}
          imageAlt={t.nav.companyItems.sectors.title}
          eyebrow={t.nav.company}
          title={t.nav.companyItems.sectors.title}
          desc={t.nav.companyItems.sectors.desc}
        />

        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.sectors.map((sector, idx) => (
              <article
                key={sector.title}
                className="group relative overflow-hidden rounded-md border border-light-outline-variant bg-light-primary-container aspect-[16/10] flex flex-col justify-end p-6"
              >
                <SafeImage
                  src={SECTOR_IMAGES[idx % SECTOR_IMAGES.length]}
                  alt={sector.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  fallbackLabel={sector.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-light-primary/80 via-light-primary/45 to-transparent" />
                <div className="relative z-10 flex flex-col gap-1.5 drop-shadow-[0_1px_2px_rgba(4,9,17,0.55)]">
                  <div className="flex items-center gap-2">
                    <span className="block w-6 h-0.5 bg-light-secondary" aria-hidden="true" />
                    <span className="font-mono text-[11px] font-medium text-light-inverse-on-surface tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h2 className="font-headline text-[22px] leading-[28px] font-bold text-white">
                    {sector.title}
                  </h2>
                  <p className="font-body text-[14px] leading-[20px] text-light-on-primary-container">
                    {sector.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-secondary text-light-on-secondary font-label text-[14px] font-bold hover:bg-light-secondary-container transition-colors cursor-pointer"
            >
              <span>{t.consultation.form.submit}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <Link
              href={r.references}
              className="inline-flex items-center justify-center px-5 py-3 rounded-sm border border-light-outline-variant font-label text-[14px] font-bold text-light-on-surface hover:bg-light-surface-container-low transition-colors"
            >
              {t.referencesSection.title}
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}
