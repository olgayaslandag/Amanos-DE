'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, FileText } from 'lucide-react';
import {
  ALL_SYSTEMS,
  getLocalizedSystem,
  localizeSystems,
  type SystemId,
} from '@/lib/amanos-data';
import { I18nProvider, useI18n } from '@/lib/i18n';
import SafeImage from './SafeImage';
import ProductGallery from './ProductGallery';
import { GALLERY } from '@/lib/gallery';
import { referenceGridItems, referencePhotosFor } from '@/lib/reference-photos';
import ReferencePhotoGrid from './ReferencePhotoGrid';
import { routesFor } from '@/lib/urls';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import CookieConsent from './CookieConsent';

interface SeriesCatalogue {
  href: string;
  fileName: string;
  title: string;
  pages: number;
  size: string;
}

/**
 * Models whose card image is a scene or photo rather than a product render on
 * white: shown edge-to-edge (cover) instead of contained. Every other model
 * card shows its manufacturer render on white.
 */
const COVER_IMAGE_MODELS = new Set<string>([
  'tornado-solar-veranda',
  'tornado-solar-carport',
]);

const SYSTEM_CATALOGUES: Partial<Record<string, SeriesCatalogue>> = {
  artos: {
    href: '/assets/aistudio/Amanos-Artos-Katalog_81429887.pdf',
    fileName: 'Amanos-Artos-Katalog.pdf',
    title: 'ARTOS',
    pages: 16,
    size: '9.7 MB',
  },
  bromo: {
    href: '/assets/aistudio/Amanos-Bromo-Katalog_ecda3bf1.pdf',
    fileName: 'Amanos-Bromo-Katalog.pdf',
    title: 'BROMO',
    pages: 20,
    size: '9.8 MB',
  },
  hekla: {
    href: '/assets/aistudio/Amanos-Hekla-Katalog_93155955.pdf',
    fileName: 'Amanos-Hekla-Katalog.pdf',
    title: 'HEKLA',
    pages: 20,
    size: '7.8 MB',
  },
  ida: {
    href: '/assets/aistudio/Amanos-Ida-Katalog_1efe5039.pdf',
    fileName: 'Amanos-Ida-Katalog.pdf',
    title: 'IDA',
    pages: 24,
    size: '12 MB',
  },
  nepal: {
    href: '/assets/aistudio/Amanos-Nepal-Katalog_b708a84a.pdf',
    fileName: 'Amanos-Nepal-Katalog.pdf',
    title: 'NEPAL',
    pages: 12,
    size: '3.2 MB',
  },
  ural: {
    href: '/assets/aistudio/Amanos-Ural-Katalog_22b6c16f.pdf',
    fileName: 'Amanos-Ural-Katalog.pdf',
    title: 'URAL',
    pages: 8,
    size: '1.7 MB',
  },
};

export default function SystemPage({ systemId }: { systemId: SystemId }) {
  return (
    <I18nProvider>
      <SystemPageContent systemId={systemId} />
    </I18nProvider>
  );
}

function SystemPageContent({ systemId }: { systemId: SystemId }) {
  const { t, lang } = useI18n();
  const r = routesFor(lang);
  const system = getLocalizedSystem(systemId, t);
  const related = localizeSystems(
    ALL_SYSTEMS.filter((s) => s.category === system?.category && s.id !== (system?.parentId ?? systemId)),
    t
  ).slice(0, 3);
  const parent = system?.parentId
    ? localizeSystems(ALL_SYSTEMS.filter((s) => s.id === system.parentId), t)[0]
    : undefined;
  const catalogue = system ? SYSTEM_CATALOGUES[system.parentId ?? system.id] : undefined;
  const referencePhotos = system ? referencePhotosFor(system.parentId ?? system.id) : [];

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header variant="transparent" />

      {!system ? (
        <main className="flex-1 max-w-7xl mx-auto px-6 py-24">
          <p className="font-body text-[15px] text-light-on-surface-variant">{t.systemPage.missing}</p>
          <Link href={r.home} className="inline-block mt-6 font-label text-[14px] font-bold text-light-secondary hover:underline">
            {t.systemPage.home}
          </Link>
        </main>
      ) : (
        <main className="flex-1">
          {(() => {
            const isToros = system.id === 'toros' || system.parentId === 'toros';
            // Product galleries belong to model pages only; series pages show the
            // model catalogue and real reference photos instead.
            const showGallery = Boolean(system.parentId) && (GALLERY[system.id]?.length ?? 0) > 0;
            const useCoverGallery = system.parentId === 'tornado';
            const showProductImage = Boolean(system.parentId);
            const showFullBleedProductImage = COVER_IMAGE_MODELS.has(system.id);

            return (
              <>
          <section className="relative h-[62vh] min-h-[420px] bg-light-primary-container">
            <SafeImage
              src={parent?.image ?? system.image}
              alt={parent?.alt ?? system.alt}
              fill
              priority
              sizes="100vw"
              className={`w-full h-full object-cover${
                isToros ? ' brightness-[1.04] contrast-[1.06] saturate-[1.14]' : ''
              }`}
              fallbackLabel={system.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-light-primary/85 via-light-primary/40 to-light-primary/10" />
            <div className="absolute inset-x-0 bottom-0 drop-shadow-[0_1px_3px_rgba(4,9,17,0.5)]">
              <div className="max-w-7xl mx-auto px-6 pb-12 pt-28">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <Link
                    href={r.home}
                    className="inline-flex items-center gap-1.5 font-label text-[11px] font-bold uppercase tracking-[0.75px] text-white/80 hover:text-white"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.systemPage.home}
                  </Link>
                  {parent && (
                    <Link
                      href={r.system(parent.id)}
                      className="inline-flex items-center gap-1.5 font-label text-[11px] font-bold uppercase tracking-[0.75px] text-white/80 hover:text-white"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      {t.systemPage.seriesOverview}: {parent.title}
                    </Link>
                  )}
                </div>
                <span className="block mt-4 font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-inverse-on-surface">
                  {system.group} · {system.kicker}
                </span>
                <h1 className="font-headline text-[30px] leading-[38px] lg:text-[42px] lg:leading-[50px] font-bold tracking-[-0.5px] text-white text-balance">
                  {system.title}
                </h1>
                <p className="mt-2 max-w-2xl font-body text-[15px] leading-[23px] text-light-on-primary-container">
                  {system.shortDesc}
                </p>
                {system.subModels && system.subModels.length > 0 && (
                  <a
                    href="#sistem-katalogu"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector('#sistem-katalogu')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="mt-5 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-secondary text-light-on-secondary font-label text-[14px] font-bold hover:bg-light-secondary-container transition-colors"
                  >
                    <span>{t.systemPage.catalogue}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <p className="font-body text-[16px] leading-[26px] text-light-on-surface-variant">
                {system.fullDesc}
              </p>
              {system.highlights.length > 0 && (
                <div>
                  <h2 className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                    {t.systemPage.highlights}
                  </h2>
                  <ul className="mt-3 flex flex-col gap-2.5">
                    {system.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 font-body text-[15px] leading-[22px] text-light-on-surface">
                        <Check className="w-4 h-4 mt-1 flex-none text-light-secondary" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {(showProductImage || system.specs.length > 0 || catalogue) && (
              <div className="lg:col-span-5 flex flex-col gap-8">
                {showProductImage && (
                  <div
                    className={`relative aspect-[4/3] rounded-md border border-light-outline-variant overflow-hidden ${
                      showFullBleedProductImage ? 'bg-light-primary-container' : 'bg-white'
                    }`}
                  >
                    <SafeImage
                      src={system.image}
                      alt={system.alt || system.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className={
                        showFullBleedProductImage
                          ? 'w-full h-full object-cover'
                          : 'w-full h-full object-contain p-4'
                      }
                      fallbackLabel={system.title}
                    />
                  </div>
                )}
                {system.specs.length > 0 && (
              <div>
                <h2 className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                  {t.systemPage.specs}
                </h2>
                <dl className="mt-3 divide-y divide-light-outline-variant border-y border-light-outline-variant">
                  {system.specs.map((spec) => (
                    <div key={spec.label} className="py-3 flex items-baseline justify-between gap-6">
                      <dt className="font-body text-[13px] text-light-on-surface-variant">{spec.label}</dt>
                      <dd className="font-body text-[13px] font-bold text-light-on-surface text-right">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
                )}
                {catalogue && (
                  <a
                    href={catalogue.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-md border border-light-outline-variant bg-light-surface-container-low p-4 transition-colors hover:border-light-secondary"
                  >
                    <div className="flex h-12 w-12 flex-none items-center justify-center rounded-sm bg-light-secondary/10 text-light-secondary">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="block font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                        {t.systemPage.cataloguePdfLabel}
                      </span>
                      <span className="mt-0.5 block truncate font-headline text-[16px] font-bold text-light-on-surface">
                        {catalogue.title}
                      </span>
                      <span className="block font-body text-[12px] text-light-on-surface-variant">
                        {catalogue.pages} {t.systemPage.cataloguePages} · {catalogue.size}
                      </span>
                    </div>
                    <span className="inline-flex flex-none items-center gap-1.5 font-label text-[12px] font-bold text-light-on-surface group-hover:text-light-secondary">
                      {t.systemPage.cataloguePdfOpen}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </a>
                )}
              </div>
            )}
          </section>

          {system.subModels && system.subModels.length > 0 && (
            <section id="sistem-katalogu" className="bg-light-surface-container-low border-y border-light-outline-variant scroll-mt-24">
              <div className="max-w-7xl mx-auto px-6 py-14">
                <h2 className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                  {t.systemPage.models}
                </h2>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {system.subModels.map((model) => {
                    const modelImage = ALL_SYSTEMS.find((s) => s.id === model.id)?.image ?? system.image;
                    const isRender = !COVER_IMAGE_MODELS.has(model.id);
                    return (
                      <Link
                        key={model.id}
                        href={r.system(model.id)}
                        className="group flex flex-col overflow-hidden rounded-md border border-light-outline-variant bg-white transition-[transform,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-light-secondary cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
                      >
                        <div className="relative aspect-[4/3] bg-white">
                          <SafeImage
                            src={modelImage}
                            alt={model.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className={`w-full h-full transition-transform duration-300 group-hover:scale-105 ${
                              isRender ? 'object-contain' : 'object-cover'
                            }`}
                            fallbackLabel={model.title}
                          />
                        </div>
                        <div className="flex items-end justify-between gap-4 border-t border-light-outline-variant bg-light-surface px-5 py-4">
                          <div className="flex flex-col gap-0.5">
                            <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                              {model.tag}
                            </span>
                            <h3 className="font-headline text-[20px] leading-[26px] font-bold text-light-on-surface">{model.title}</h3>
                          </div>
                          <span className="inline-flex flex-none items-center gap-1.5 font-label text-[12px] font-bold text-light-on-surface-variant group-hover:text-light-secondary">
                            {t.hero.details}
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {showGallery && (
            <ProductGallery
              images={GALLERY[system.id]}
              title={system.title}
              label={t.systemPage.gallery}
              variant={useCoverGallery ? 'cover' : 'contain'}
              enhanced={isToros}
            />
          )}
              </>
            );
          })()}

          {referencePhotos.length > 0 && (
            <section
              id="referenzprojekte"
              className="bg-light-surface-container-low border-y border-light-outline-variant scroll-mt-24"
            >
              <div className="max-w-7xl mx-auto px-6 py-14">
                <h2 className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                  {t.systemPage.references}
                </h2>
                <p className="mt-2 mb-6 max-w-2xl font-body text-[15px] leading-[23px] text-light-on-surface-variant">
                  {t.systemPage.referencesDesc}
                </p>
                <ReferencePhotoGrid items={referenceGridItems(referencePhotos, t)} />
              </div>
            </section>
          )}

          {related.length > 0 && (
            <section className="max-w-7xl mx-auto px-6 py-14">
              <h2 className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                {t.systemPage.related}
              </h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={r.system(item.id)}
                    className="group relative overflow-hidden rounded-md border border-light-outline-variant bg-light-primary-container aspect-[4/3] flex flex-col justify-end p-5 transition-transform duration-200 ease-out hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      fallbackLabel={item.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-light-primary/80 via-light-primary/45 to-transparent" />
                    <div className="relative z-10 drop-shadow-[0_1px_2px_rgba(4,9,17,0.55)]">
                      <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-inverse-on-surface">
                        {item.group} · {item.kicker}
                      </span>
                      <h3 className="font-headline text-[20px] leading-[26px] font-bold text-white">{item.title}</h3>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </main>
      )}

      <Footer />
      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}
