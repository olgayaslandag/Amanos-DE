'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { localizeReferences } from '@/lib/amanos-data';
import { I18nProvider, useI18n } from '@/lib/i18n';
import SafeImage from './SafeImage';
import { routesFor } from '@/lib/urls';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import CookieConsent from './CookieConsent';

export default function ReferenceDetailPage({ referenceId }: { referenceId: string }) {
  return (
    <I18nProvider>
      <ReferenceDetailContent referenceId={referenceId} />
    </I18nProvider>
  );
}

function ReferenceDetailContent({ referenceId }: { referenceId: string }) {
  const { t, lang } = useI18n();
  const r = routesFor(lang);
  const references = localizeReferences(t);
  const project = references.find((r) => r.id === referenceId);
  const others = references.filter((r) => r.id !== referenceId).slice(0, 2);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const gallery = project?.gallery ?? [];
  const localizedGallery = project
    ? gallery.map((g, i) => ({
        ...g,
        alt:
          t.referencesSection.items[project.id as keyof typeof t.referencesSection.items].gallery[i] ??
          g.alt,
      }))
    : gallery;
  const activeLightbox = lightboxIndex !== null ? localizedGallery[lightboxIndex] : undefined;

  const closeLightbox = () => setLightboxIndex(null);
  const stepLightbox = (delta: number) =>
    setLightboxIndex((prev) =>
      prev === null ? prev : (prev + delta + localizedGallery.length) % localizedGallery.length
    );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightboxIndex, localizedGallery.length]);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header variant="transparent" />

      {!project ? (
        <main className="flex-1 max-w-7xl mx-auto px-6 py-24">
          <p className="font-body text-[15px] text-light-on-surface-variant">{t.systemPage.missing}</p>
          <Link href={r.references} className="inline-block mt-6 font-label text-[14px] font-bold text-light-secondary hover:underline">
            {t.referencesSection.backToReferences}
          </Link>
        </main>
      ) : (
        <main className="flex-1">
          {/* Hero — transparent header overlays the project photo */}
          <section className="relative h-[62vh] min-h-[420px] bg-light-primary-container">
            <SafeImage
              src={project.image}
              alt={project.alt}
              fill
              priority
              sizes="100vw"
              className="w-full h-full object-cover"
              fallbackLabel={project.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-light-primary/95 via-light-primary/50 to-light-primary/25" />
            <div className="absolute inset-x-0 bottom-0">
              <div className="max-w-7xl mx-auto px-6 pb-12 pt-28">
                <Link
                  href={r.references}
                  className="inline-flex items-center gap-1.5 font-label text-[11px] font-bold uppercase tracking-[0.75px] text-white/80 hover:text-white"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.referencesSection.backToReferences}
                </Link>
                <span className="block mt-4 font-mono text-[12px] font-medium text-light-inverse-on-surface">
                  {project.meta}
                </span>
                <h1 className="font-headline text-[30px] leading-[38px] lg:text-[48px] lg:leading-[56px] font-bold tracking-[-0.5px] text-white text-balance max-w-3xl">
                  {project.title}
                </h1>
                <p className="mt-3 max-w-2xl font-body text-[16px] leading-[24px] text-light-on-primary-container">
                  {project.desc}
                </p>
              </div>
            </div>
          </section>

          {/* Body: story + data */}
          <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <p className="font-body text-[16px] leading-[26px] text-light-on-surface-variant">
                {project.fullDesc}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`${r.contact}?system=${encodeURIComponent(t.referencesSection.requestCta)}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-secondary text-light-on-secondary font-label text-[14px] font-bold hover:bg-light-secondary-container transition-colors"
                >
                  <span>{t.referencesSection.requestCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href={r.references}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-sm border border-light-outline-variant font-label text-[14px] font-bold text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                >
                  {t.referencesSection.backToReferences}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <h2 className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                {t.referencesSection.details}
              </h2>
              <dl className="mt-3 divide-y divide-light-outline-variant border-y border-light-outline-variant">
                <div className="py-3 flex items-baseline justify-between gap-6">
                  <dt className="font-body text-[13px] text-light-on-surface-variant">
                    {t.referencesSection.location}
                  </dt>
                  <dd className="font-body text-[13px] font-bold text-light-on-surface text-right">{project.meta}</dd>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-6">
                  <dt className="font-body text-[13px] text-light-on-surface-variant">
                    {t.referencesSection.labels.area}
                  </dt>
                  <dd className="font-body text-[13px] font-bold text-light-on-surface text-right">{project.area}</dd>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-6">
                  <dt className="font-body text-[13px] text-light-on-surface-variant">
                    {t.referencesSection.labels.color}
                  </dt>
                  <dd className="font-body text-[13px] font-bold text-light-on-surface text-right">{project.color}</dd>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-6">
                  <dt className="font-body text-[13px] text-light-on-surface-variant">
                    {t.referencesSection.labels.duration}
                  </dt>
                  <dd className="font-body text-[13px] font-bold text-light-on-surface text-right">{project.duration}</dd>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-6">
                  <dt className="font-body text-[13px] text-light-on-surface-variant">
                    {t.referencesSection.systemsLabel}
                  </dt>
                  <dd className="font-body text-[13px] font-bold text-light-on-surface text-right">{project.systemsTag}</dd>
                </div>
              </dl>
            </div>
          </section>

          {/* Project gallery */}
          {localizedGallery.length > 0 && (
            <section className="bg-light-surface-container-low border-y border-light-outline-variant">
              <div className="max-w-7xl mx-auto px-6 py-14">
                <h2 className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                  {t.referencesSection.gallery}
                </h2>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {localizedGallery.map((item, idx) => (
                    <button
                      key={`${item.alt}-${idx}`}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`${t.referencesSection.gallery}: ${item.alt}`}
                      className="group relative block overflow-hidden rounded-md border border-light-outline-variant bg-light-primary-container aspect-[4/3] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        fallbackLabel={project.title}
                      />
                      <span className="absolute inset-x-0 bottom-0 block bg-gradient-to-t from-light-primary/90 to-transparent px-5 pb-4 pt-10 font-body text-[13px] leading-[18px] text-white">
                        {item.alt}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Other references */}
          {others.length > 0 && (
            <section className="max-w-7xl mx-auto px-6 py-14">
              <h2 className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                {t.referencesSection.title}
              </h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {others.map((item) => (
                  <Link
                    key={item.id}
                    href={`${r.references}/${item.id}`}
                    className="group relative overflow-hidden rounded-md border border-light-outline-variant bg-light-primary-container aspect-[16/9] flex flex-col justify-end p-6 transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      fallbackLabel={item.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-light-primary/95 via-light-primary/60 to-light-primary/15" />
                    <div className="relative z-10 flex flex-col gap-1">
                      <span className="font-mono text-[12px] font-medium text-light-inverse-on-surface">
                        {item.meta}
                      </span>
                      <h3 className="font-headline text-[22px] leading-[28px] font-bold text-white">{item.title}</h3>
                      <span className="mt-1 inline-flex items-center gap-1.5 font-label text-[12px] font-bold text-white/80 group-hover:text-white">
                        {t.referencesSection.viewProject}
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </main>
      )}

      {/* Lightbox */}
      {activeLightbox && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.alt}
          className="fixed inset-0 z-[1100] bg-light-primary/95 backdrop-blur-sm flex flex-col"
        >
          <div className="relative z-10 flex items-center justify-between gap-4 px-6 py-4">
            <span className="font-mono text-[12px] font-medium text-white/70 tabular-nums">
              0{lightboxIndex + 1} / 0{localizedGallery.length}
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label={t.referencesSection.close}
              className="inline-flex items-center justify-center w-11 h-11 rounded-sm text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            aria-label={t.referencesSection.close}
            onClick={closeLightbox}
            className="absolute inset-0 cursor-default"
          />
          <div className="relative z-10 flex-1 mx-4 mb-4 overflow-hidden rounded-md bg-light-primary-container pointer-events-none">
            <SafeImage
              src={activeLightbox.image}
              alt={activeLightbox.alt}
              fill
              priority
              sizes="100vw"
              className="w-full h-full object-contain"
              fallbackLabel={project?.title ?? ''}
            />
          </div>
          <div className="relative z-10">
            <p className="px-6 pb-2 text-center font-body text-[14px] leading-[20px] text-white">
              {activeLightbox.alt}
            </p>
            <div className="flex items-center justify-center gap-3 pb-6 pt-2">
              <button
                type="button"
                aria-label={t.hero.prev}
                onClick={() => stepLightbox(-1)}
                className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-white/25 bg-white/5 text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={t.hero.next}
                onClick={() => stepLightbox(1)}
                className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-white/25 bg-white/5 text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}
