'use client';

import { useState } from 'react';
import { I18nProvider } from '@/lib/i18n';
import Header from './Header';
import HeroSlider from './HeroSlider';
import SectorStrip from './SectorStrip';
import OutdoorSection from './OutdoorSection';
import ArchitecturalSection from './ArchitecturalSection';
import AboutSection from './AboutSection';
import ReferencesSection from './ReferencesSection';
import ConsultationSection from './ConsultationSection';
import Footer from './Footer';
import CookieConsent from './CookieConsent';
import WhatsAppButton from './WhatsAppButton';

export default function AmanosApp() {
  return (
    <I18nProvider>
      <AmanosAppInner />
    </I18nProvider>
  );
}

function AmanosAppInner() {
  const [preselectedQuoteSystem, setPreselectedQuoteSystem] = useState<string>('');

  // Quote CTAs navigate to the contact page (no on-page scroll links).
  const handleRequestQuote = (systemOrCategory: string) => {
    setPreselectedQuoteSystem(systemOrCategory);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header />

      <main id="top" className="flex-1">
        <HeroSlider />

        <SectorStrip />

        <OutdoorSection onRequestQuote={handleRequestQuote} />

        <ArchitecturalSection onRequestQuote={handleRequestQuote} />

        <AboutSection onRequestQuote={handleRequestQuote} />

        <ReferencesSection onRequestQuote={handleRequestQuote} />

        <ConsultationSection
          selectedSystem={preselectedQuoteSystem}
          onSystemChange={setPreselectedQuoteSystem}
          sectionId="konfigurator"
        />
      </main>

      <Footer />

      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}
