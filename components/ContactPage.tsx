'use client';

import { useEffect, useState } from 'react';
import { I18nProvider } from '@/lib/i18n';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import CookieConsent from './CookieConsent';
import ConsultationSection from './ConsultationSection';
import DealersSection from './DealersSection';
import PageHero from './PageHero';
import { useI18n } from '@/lib/i18n';
import heroContactImg from '@/src/assets/images/tornado_pergola_poolside_1797949729898.jpg';

export default function ContactPage() {
  return (
    <I18nProvider>
      <ContactPageContent />
    </I18nProvider>
  );
}

function ContactPageContent() {
  const { t } = useI18n();
  const [selectedSystem, setSelectedSystem] = useState('');
  const [selectedModel, setSelectedModel] = useState('');

  // Static export: preselection arrives via query string (from system pages),
  // read once after mount to avoid hydration mismatch.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sys = params.get('system');
    const mdl = params.get('model');
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time preselection from query string
    if (sys) setSelectedSystem(sys);
    if (mdl) setSelectedModel(mdl);
  }, []);

  const handleSystemChange = (next: string) => {
    setSelectedSystem(next);
    setSelectedModel('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header variant="transparent" />
      <main className="flex-1">
        <PageHero
          image={heroContactImg}
          imageAlt={t.consultation.title}
          eyebrow={t.consultation.eyebrow}
          title={t.consultation.title}
          desc={t.consultation.desc}
        />
        <ConsultationSection
          selectedSystem={selectedSystem}
          onSystemChange={handleSystemChange}
          sectionId="iletisim"
          selectedModel={selectedModel}
          onModelChange={setSelectedModel}
        />
        <DealersSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}
