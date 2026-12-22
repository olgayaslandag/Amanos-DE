'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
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
import { routesFor } from '@/lib/urls';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import CookieConsent from './CookieConsent';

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
            const useCoverGallery =
              !system.parentId ||
              isToros ||
              system.parentId === 'amber' ||
              system.parentId === 'tornado';
            const showProductImage = Boolean(system.parentId) && !isToros;
            const showFullBleedProductImage =
              system.parentId === 'amber' || system.parentId === 'tornado';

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
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`${r.contact}?system=${encodeURIComponent(system.title)}${system.parentId ? `&model=${encodeURIComponent(system.title)}` : ''}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-secondary text-light-on-secondary font-label text-[14px] font-bold hover:bg-light-secondary-container transition-colors"
                >
                  <span>{system.parentId ? t.systemPage.quoteModel : t.systemPage.quote}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href={system.category === 'outdoor' ? r.outdoor : r.architectural}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-sm border border-light-outline-variant font-label text-[14px] font-bold text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                >
                  {t.systemPage.overview}
                </Link>
              </div>
            </div>

            {(showProductImage || system.specs.length > 0) && (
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
              </div>
            )}
          </section>

          {(GALLERY[system.id]?.length ?? 0) > 0 && (
            <ProductGallery
              images={GALLERY[system.id]}
              title={system.title}
              label={t.systemPage.gallery}
              variant={useCoverGallery ? 'cover' : 'contain'}
              enhanced={isToros}
            />
          )}

          {system.subModels && system.subModels.length > 0 && (
            <section id="sistem-katalogu" className="bg-light-surface-container-low border-y border-light-outline-variant scroll-mt-24">
              <div className="max-w-7xl mx-auto px-6 py-14">
                <h2 className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                  {t.systemPage.models}
                </h2>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {system.subModels.map((model) => (
                    <Link
                      key={model.id}
                      href={r.system(model.id)}
                      className="group relative overflow-hidden rounded-md border border-light-outline-variant bg-light-primary-container aspect-[4/3] flex flex-col justify-end p-5 transition-transform duration-200 ease-out hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
                    >
                      <SafeImage
                        src={ALL_SYSTEMS.find((s) => s.id === model.id)?.image ?? system.image}
                        alt={model.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105${
                          isToros ? ' brightness-[1.03] contrast-[1.06] saturate-[1.12]' : ''
                        }`}
                        fallbackLabel={model.title}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-light-primary/80 via-light-primary/45 to-transparent" aria-hidden="true" />
                      <div className="relative z-10 flex flex-col gap-1 drop-shadow-[0_1px_2px_rgba(4,9,17,0.55)]">
                        <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-inverse-on-surface">
                          {model.tag}
                        </span>
                        <h3 className="font-headline text-[20px] leading-[26px] font-bold text-white">{model.title}</h3>
                        <span className="mt-1 inline-flex items-center gap-1.5 font-label text-[12px] font-bold text-white/80 group-hover:text-white">
                          {t.hero.details}
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}
              </>
            );
          })()}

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
