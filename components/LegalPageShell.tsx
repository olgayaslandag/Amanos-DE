'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { I18nProvider } from '@/lib/i18n';
import { COMPANY } from '@/lib/company';
import { routesFor } from '@/lib/urls';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import CookieConsent from './CookieConsent';
import PageHero from './PageHero';
import heroRefsImg from '@/src/assets/images/references/arch-21.avif';

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

interface LegalPageProps {
  title: string;
  intro: string;
  sections: LegalSection[];
  otherHref: string;
  otherLabel: string;
}

export default function LegalPageShell(props: { kind: 'privacy' | 'cookies' }) {
  return (
    <I18nProvider>
      <LegalPageContent kind={props.kind} />
    </I18nProvider>
  );
}

function LegalPageContent({ kind }: { kind: 'privacy' | 'cookies' }) {
  const { t, lang } = useI18n();
  const r = routesFor(lang);
  const page = kind === 'privacy' ? t.legalPages.privacy : t.legalPages.cookies;
  const other = kind === 'privacy' ? t.legalPages.cookies : t.legalPages.privacy;
  const otherHref = kind === 'privacy' ? r.cookies : r.privacy;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header variant="transparent" />
      <PageHero
        image={heroRefsImg}
        imageAlt={page.title}
        eyebrow={t.legalPages.updated}
        title={page.title}
        desc={page.intro}
      />
      <main className="flex-1">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link
          href={r.home}
          className="inline-flex items-center gap-1.5 font-label text-[13px] font-bold uppercase tracking-wider text-light-secondary hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {t.legalPages.back}
        </Link>

        <h1 className="font-headline text-[28px] leading-[36px] lg:text-[36px] lg:leading-[44px] font-bold tracking-[-0.5px] mt-6 text-balance">
          {page.title}
        </h1>
        <p className="font-mono text-[12px] text-light-on-surface-variant mt-2">
          {t.legalPages.updated}
        </p>

        <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant mt-6">
          {page.intro}
        </p>

        <div className="mt-8 flex flex-col gap-7">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-headline text-[18px] leading-[26px] font-bold text-light-on-surface">
                {section.heading}
              </h2>
              <div className="mt-2 flex flex-col gap-2">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="font-body text-[14px] leading-[22px] text-light-on-surface-variant"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-light-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="font-body text-[13px] text-light-on-surface-variant">
            {COMPANY.legalName} ·{' '}
            <a href={`mailto:${COMPANY.email}`} className="text-light-secondary hover:underline">
              {COMPANY.email}
            </a>
          </div>
          <Link
            href={otherHref}
            className="font-label text-[13px] font-bold text-light-secondary hover:underline"
          >
            {other.title} →
          </Link>
        </div>
      </div>
      </main>
      <Footer />
      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}
