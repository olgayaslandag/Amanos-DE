'use client';

import { I18nProvider, useI18n } from '@/lib/i18n';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import CookieConsent from './CookieConsent';
import PageHero from './PageHero';
import ReferencesSection from './ReferencesSection';
import { openQuoteModal } from './QuoteModal';
import heroRefsImg from '@/src/assets/images/amber_veranda_twilight_1797949728683.jpg';

export default function ReferencesPage() {
  return (
    <I18nProvider>
      <ReferencesPageContent />
    </I18nProvider>
  );
}

function ReferencesPageContent() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header variant="transparent" />
      <main className="flex-1">
        <PageHero
          image={heroRefsImg}
          imageAlt={t.referencesSection.title}
          eyebrow={t.referencesSection.eyebrow}
          title={t.referencesSection.title}
          desc={t.referencesSection.desc}
        />
        <ReferencesSection
          onRequestQuote={(ctx) => {
            openQuoteModal({ system: ctx });
          }}
        />
        <div className="max-w-7xl mx-auto px-6 pb-16 -mt-4">
          <button
            type="button"
            onClick={() => openQuoteModal({ system: t.referencesSection.requestCta })}
            className="inline-flex items-center gap-1.5 font-label text-[14px] font-bold text-light-secondary hover:underline cursor-pointer"
          >
            {t.referencesSection.requestCta}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}
