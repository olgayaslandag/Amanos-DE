'use client';

import Link from 'next/link';
import { ArrowRight, Factory, Network, PlayCircle } from 'lucide-react';
import { I18nProvider, useI18n } from '@/lib/i18n';
import { routesFor } from '@/lib/urls';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import CookieConsent from './CookieConsent';
import SafeImage from './SafeImage';
import { openQuoteModal } from './QuoteModal';

import extrusionPlantImg from '@/src/assets/images/about_extrusion_facility_1798191632281.jpg';
import artosCardImg from '@/src/assets/images/artos_ida_sliding_1797936608873.jpg';
import bromoCardImg from '@/src/assets/images/hekla_bromo_facade_1797936611665.jpg';

const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/channel/UCHTq24eG3FvWzNyXa4ypNug';

export default function AboutPage() {
  return (
    <I18nProvider>
      <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
        <Header variant="transparent" />
        <AboutContent />
        <Footer />
        <WhatsAppButton />
        <CookieConsent />
      </div>
    </I18nProvider>
  );
}

function AboutContent() {
  const { t, lang } = useI18n();
  const r = routesFor(lang);
  const p = t.about.page;

  return (
    <main className="flex-1">
      {/* 1. Corporate Hero + 4-Column KPI Strip */}
      <section className="w-full bg-[#121416] text-white pt-32 pb-16 lg:pt-36 lg:pb-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-12">
          <div className="max-w-3xl flex flex-col gap-5">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-body text-[13px] text-white/60">
              <Link href={r.home} className="hover:text-white transition-colors">
                {p.breadcrumbHome}
              </Link>
              <span aria-hidden="true">/</span>
              <span>{p.breadcrumbGroup}</span>
              <span aria-hidden="true">/</span>
              <span className="text-white">{p.breadcrumbCurrent}</span>
            </nav>

            <span className="font-label text-[11px] font-bold uppercase tracking-[0.14em] text-light-inverse-on-surface">
              {p.heroKicker}
            </span>

            <h1 className="font-display text-[32px] leading-[38px] lg:text-[48px] lg:leading-[56px] font-bold tracking-[-0.75px] text-white text-balance">
              {p.heroTitle}
            </h1>

            <p className="font-body text-[16px] leading-[26px] lg:text-[18px] lg:leading-[28px] text-white/80 max-w-2xl">
              {p.heroDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-white/15">
            {p.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1.5">
                <div className="font-display text-[32px] leading-[38px] lg:text-[36px] lg:leading-[42px] font-bold tracking-[-0.5px] text-white tabular-nums">
                  {stat.value}
                  {stat.unit && (
                    <span className="ml-1 font-body text-[18px] font-normal text-white/70">
                      {stat.unit}
                    </span>
                  )}
                </div>
                <div className="font-label text-[13px] font-bold text-white">
                  {stat.label}
                </div>
                <p className="font-body text-[13px] leading-[19px] text-white/65">
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. System House Vision & Integrated Facilities Mosaic */}
      <section id="sistem-evi" className="w-full py-16 lg:py-24 bg-light-surface">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-5">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.14em] text-light-secondary">
                {p.visionKicker}
              </span>
              <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[42px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
                {p.visionTitle}
              </h2>
              <div className="flex flex-col gap-4 font-body text-[15px] leading-[25px] text-light-on-surface-variant max-w-prose">
                <p>{p.visionP1}</p>
                <p>{p.visionP2}</p>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <div className="p-6 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-start gap-4">
                <Network className="w-6 h-6 text-light-on-surface shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                    {p.integrationTitle}
                  </span>
                  <p className="font-body text-[14px] leading-[21px] text-light-on-surface">
                    {p.integrationDesc}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant">
                {p.quickSeries.map((item) => (
                  <Link
                    key={item.id}
                    href={r.system(item.id)}
                    className="p-2.5 rounded-sm text-center hover:bg-light-surface transition-colors flex flex-col gap-0.5"
                  >
                    <span className="font-label text-[11px] font-bold uppercase tracking-[0.5px] text-light-on-surface-variant">
                      {item.category}
                    </span>
                    <span className="font-body text-[13px] font-bold text-light-on-surface">
                      {item.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="relative rounded-md overflow-hidden group h-[320px] sm:h-[360px] bg-light-primary-container">
              <SafeImage
                src={extrusionPlantImg}
                alt={p.plantTitle}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                fallbackLabel={p.plantTitle}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121416]/90 via-[#121416]/35 to-transparent flex flex-col justify-end p-6 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <Factory className="w-4 h-4 text-light-inverse-on-surface" aria-hidden="true" />
                  <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-inverse-on-surface">
                    {p.plantKicker}
                  </span>
                </div>
                <h3 className="font-headline text-[22px] leading-[28px] font-bold text-white">
                  {p.plantTitle}
                </h3>
                <p className="font-body text-[13px] leading-[19px] text-white/80 mt-1 tabular-nums">
                  {p.plantDesc}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
              <Link
                href={r.system('artos')}
                className="relative rounded-md overflow-hidden group h-[210px] sm:h-[220px] bg-light-primary-container"
              >
                <SafeImage
                  src={artosCardImg}
                  alt={p.cardArtosTitle}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  fallbackLabel={p.cardArtosTitle}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121416]/85 via-[#121416]/25 to-transparent flex flex-col justify-end p-5 text-white">
                  <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-white/75">
                    {p.cardArtosTag}
                  </span>
                  <span className="font-headline text-[16px] leading-[22px] font-bold text-white mt-0.5">
                    {p.cardArtosTitle}
                  </span>
                </div>
              </Link>

              <Link
                href={r.system('bromo')}
                className="relative rounded-md overflow-hidden group h-[210px] sm:h-[220px] bg-light-primary-container"
              >
                <SafeImage
                  src={bromoCardImg}
                  alt={p.cardBromoTitle}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  fallbackLabel={p.cardBromoTitle}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121416]/85 via-[#121416]/25 to-transparent flex flex-col justify-end p-5 text-white">
                  <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-white/75">
                    {p.cardBromoTag}
                  </span>
                  <span className="font-headline text-[16px] leading-[22px] font-bold text-white mt-0.5">
                    {p.cardBromoTitle}
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Corporate Values (Editorial Hairline Grid) */}
      <section id="degerlerimiz" className="w-full py-16 lg:py-24 bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 flex flex-col">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.14em] text-light-secondary block mb-2">
                {p.valuesKicker}
              </span>
              <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[42px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
                {p.valuesTitle}
              </h2>
            </div>
            <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant max-w-md">
              {p.valuesDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 border-t border-light-outline-variant pt-10">
            {p.values.map((val) => (
              <div key={val.title} className="flex flex-col gap-2 pb-7 border-b border-light-outline-variant">
                <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                  {val.kicker}
                </span>
                <h3 className="font-headline text-[20px] leading-[26px] font-bold text-light-on-surface">
                  {val.title}
                </h3>
                <p className="font-body text-[14px] leading-[23px] text-light-on-surface-variant">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Production Power & 5-Step Methodology */}
      <section id="uretim" className="w-full py-16 lg:py-24 bg-light-surface">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-12">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.14em] text-light-secondary">
              {p.processKicker}
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[42px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
              {p.processTitle}
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
              {p.processDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {p.steps.map((step) => (
              <div
                key={step.num}
                className="flex flex-col gap-3 pt-6 border-t border-light-outline-variant"
              >
                <span className="font-mono text-[28px] leading-[32px] font-bold text-light-secondary tabular-nums">
                  {step.num}
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-on-surface-variant">
                    {step.tag}
                  </span>
                  <h3 className="font-headline text-[17px] leading-[23px] font-bold text-light-on-surface">
                    {step.title}
                  </h3>
                </div>
                <p className="font-body text-[13px] leading-[20px] text-light-on-surface-variant">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Digital Factory Tour & Projects Banner */}
      <section className="w-full pb-16 lg:pb-20 bg-light-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-md bg-[#121416] text-white px-8 py-12 lg:px-12 lg:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl flex flex-col gap-3">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.14em] text-light-inverse-on-surface">
                {p.tourKicker}
              </span>
              <h2 className="font-headline text-[24px] leading-[30px] lg:text-[32px] lg:leading-[38px] font-bold tracking-[-0.5px] text-white text-balance">
                {p.tourTitle}
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-white/75">
                {p.tourDesc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-secondary text-light-on-secondary font-label text-[14px] font-bold hover:bg-light-secondary-container transition-colors whitespace-nowrap shrink-0"
              >
                <PlayCircle className="w-4 h-4" aria-hidden="true" />
                <span>{p.tourYoutubeCta}</span>
              </a>
              <Link
                href={r.references}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm border border-white/25 text-white font-label text-[14px] font-bold hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{p.tourRefsCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Technical Specification & Consultation CTA Band */}
      <section className="w-full py-16 lg:py-20 bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.14em] text-light-secondary">
              {p.ctaKicker}
            </span>
            <h2 className="font-headline text-[24px] leading-[30px] lg:text-[32px] lg:leading-[38px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
              {p.ctaTitle}
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
              {p.ctaDesc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openQuoteModal({})}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-secondary text-light-on-secondary font-label text-[14px] font-bold hover:bg-light-secondary-container transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{p.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <Link
              href={r.architectural}
              className="inline-flex items-center justify-center px-6 py-3 rounded-sm border border-light-outline-variant bg-light-surface font-label text-[14px] font-bold text-light-on-surface hover:border-light-secondary hover:text-light-secondary transition-colors whitespace-nowrap shrink-0"
            >
              {p.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
