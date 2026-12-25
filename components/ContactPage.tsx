'use client';

import { I18nProvider } from '@/lib/i18n';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import CookieConsent from './CookieConsent';
import ConsultationSection from './ConsultationSection';
import PageHero from './PageHero';
import { useI18n } from '@/lib/i18n';
import heroContactImg from '@/src/assets/images/amber_veranda_twilight_1797949728683.jpg';

export default function ContactPage() {
  return (
    <I18nProvider>
      <ContactPageContent />
    </I18nProvider>
  );
}

function ContactPageContent() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header variant="transparent" />
      <main className="flex-1">
        <PageHero
          image={heroContactImg}
          imageAlt={t.contactForm.title}
          eyebrow={t.contactForm.eyebrow}
          title={t.contactForm.title}
          desc={t.contactForm.desc}
        />
        <ConsultationSection sectionId="iletisim" />
      </main>
      <Footer />
      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}
