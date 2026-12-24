'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import {
  OUTDOOR_SYSTEMS,
  ARCHITECTURAL_SYSTEMS,
  localizeSystems,
} from '@/lib/amanos-data';
import { useI18n } from '@/lib/i18n';
import { routesFor } from '@/lib/urls';
import { COMPANY } from '@/lib/company';
import Link from 'next/link';
import { reopenCookieConsent } from './CookieConsent';

type LegalModalType = 'impressum' | null;

export default function Footer() {
  const { t, lang } = useI18n();
  const r = routesFor(lang);
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  const outdoorLinks = localizeSystems(OUTDOOR_SYSTEMS, t).map((s) => ({
    label: s.title,
    systemId: s.id,
  }));
  const archLinks = localizeSystems(ARCHITECTURAL_SYSTEMS, t).map((s) => ({
    label: s.title,
    systemId: s.id,
  }));

  return (
    <footer className="bg-light-primary text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-light-on-primary-container/20">
          <div className="flex flex-col gap-3">
            <a
              href={r.home}
              className="font-display text-xl font-bold tracking-tight text-white self-start whitespace-nowrap"
            >
              <img src="/amanos-logo-white.png" alt="Amanos System GmbH" style={{ height: 60 }} />
            </a>
            <p className="font-body text-[13px] leading-[18px] text-light-on-primary-container">
              {t.footer.blurb}
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <h4 className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-white mb-2">
              {t.nav.outdoor}
            </h4>
            {outdoorLinks.map((link) => (
              <Link
                key={link.systemId}
                href={r.system(link.systemId)}
                className="text-left font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-1.5">
            <h4 className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-white mb-2">
              {t.nav.architectural}
            </h4>
            {archLinks.map((link) => (
              <Link
                key={link.systemId}
                href={r.system(link.systemId)}
                className="text-left font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-1.5">
            <h4 className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-white mb-2">
              {t.footer.contactTitle}
            </h4>
            <p className="font-body text-[13px] text-light-on-primary-container">
              {t.footer.showroomLine}
              <br />
              Porschestraße 1, 38465 Brome
            </p>
            <Link
              href={`${r.contact}#bayiler`}
              className="font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors"
            >
              {t.dealers.title}
            </Link>
            <a
              href={`mailto:${COMPANY.email}`}
              className="font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors"
            >
              {COMPANY.email}
            </a>
            <a
              href={COMPANY.phoneHref}
              className="font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors font-mono tabular-nums"
            >
              {COMPANY.phone}
            </a>
            <Link
              href={r.contact}
              className="font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors"
            >
              {t.nav.contact}
            </Link>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-[13px] text-light-on-primary-container">
            {t.footer.copyright}
          </p>
          <div className="flex flex-wrap items-center gap-2 font-body text-[13px] text-light-on-primary-container">
            <button
              type="button"
              onClick={() => setLegalModal('impressum')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t.footer.imprint}
            </button>
            <span aria-hidden="true">·</span>
            <Link href={r.privacy} className="hover:text-white transition-colors">
              {t.footer.privacy}
            </Link>
            <span aria-hidden="true">·</span>
            <Link href={r.cookies} className="hover:text-white transition-colors">
              {t.footer.legal.cookiesLink}
            </Link>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={reopenCookieConsent}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t.cookieBanner.reopen}
            </button>
          </div>
        </div>
      </div>

      {/* Legal Notice Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={() => setLegalModal(null)}
            className="fixed inset-0 bg-light-primary/75 backdrop-blur-xs"
          />
          <div className="relative z-10 w-full max-w-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded-md shadow-2xl p-6 sm:p-8 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <h3 id="legal-modal-title" className="font-headline text-[20px] font-bold">
                {t.footer.legal.imprintTitle}
              </h3>
              <button
                type="button"
                aria-label={t.footer.closeModal}
                onClick={() => setLegalModal(null)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-sm border border-light-outline-variant hover:bg-light-surface-container-low cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="font-body text-[14px] leading-[21px] text-light-on-surface-variant flex flex-col gap-3">
                <p>
                  <strong className="text-light-on-surface">{COMPANY.legalName}</strong>
                  <br />
                  {COMPANY.street}
                  <br />
                  {COMPANY.postalCode} {COMPANY.city}
                  <br />
                  {COMPANY.country}
                </p>
                <p>
                  {t.footer.legal.gf}: {COMPANY.managingDirector}
                  <br />
                  {t.footer.legal.form}: {COMPANY.legalForm}
                  <br />
                  {t.footer.legal.court}: {COMPANY.registerCourt}
                  <br />
                  {t.footer.legal.reg}: {COMPANY.registerNumber}
                  <br />
                  {t.footer.legal.vat}: {COMPANY.vatId}
                </p>
                <p>
                  {t.footer.legal.imprintPhone}:{' '}
                  <a href={COMPANY.phoneHref} className="hover:text-light-secondary">
                    {COMPANY.phone}
                  </a>
                  <br />
                  {t.footer.legal.imprintEmail}:{' '}
                  <a href={`mailto:${COMPANY.email}`} className="hover:text-light-secondary">
                    {COMPANY.email}
                  </a>
                </p>
                <p>
                  <strong className="text-light-on-surface">
                    {t.footer.legal.contentResponsibleLabel}
                  </strong>
                  <br />
                  {COMPANY.contentResponsible}
                </p>
                <p>{t.footer.legal.vsbg}</p>
                <p className="text-[13px] opacity-90">{t.footer.legal.imprintNorm}</p>
              </div>
          </div>
        </div>
      )}
    </footer>
  );
}
