'use client';

import { I18nProvider, useI18n } from '@/lib/i18n';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import CookieConsent from './CookieConsent';
import PageHero from './PageHero';
import ReferencesSection from './ReferencesSection';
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
        <ReferencesSection showAll />
      </main>
      <Footer />
      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}
