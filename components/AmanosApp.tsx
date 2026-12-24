'use client';

import { I18nProvider } from '@/lib/i18n';
import Header from './Header';
import HeroSlider from './HeroSlider';
import SectorStrip from './SectorStrip';
import OutdoorSection from './OutdoorSection';
import ArchitecturalSection from './ArchitecturalSection';
import AboutSection from './AboutSection';
import ReferencesSection from './ReferencesSection';
import DealersSection from './DealersSection';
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
  const handleRequestQuote = () => {};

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

        <DealersSection />
      </main>

      <Footer />

      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}
