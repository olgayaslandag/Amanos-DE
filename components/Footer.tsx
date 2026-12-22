'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, X } from 'lucide-react';

interface FooterProps {
  onSelectSystem: (systemId: string) => void;
  onOpenComplementary: () => void;
}

type LegalModalType = 'impressum' | 'datenschutz' | null;

export default function Footer({ onSelectSystem, onOpenComplementary }: FooterProps) {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  return (
    <footer id="kontakt" className="bg-light-primary text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-light-on-primary-container/20">
          <div className="flex flex-col gap-3">
            <a
              href="#top"
              aria-label="Amanos System Startseite"
              className="inline-flex items-center self-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Image
                src="/assets/aistudio/amanos-logo-white_77755241.png"
                alt="Amanos Aluminium Systems"
                width={625}
                height={185}
                className="h-12 w-auto object-contain block"
              />
            </a>
            <p className="font-body text-[13px] leading-[18px] text-light-on-primary-container">
              Ihr autorisierter Fachpartner in Deutschland für Beratung, Aufmaß und Montage von
              Amanos Outdoor- und Architektursystemen.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <h4 className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-white mb-2">
              OUTDOOR-SYSTEME
            </h4>
            <button
              type="button"
              onClick={() => onSelectSystem('tornado')}
              className="text-left font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors cursor-pointer"
            >
              Tornado Bioklimatik Pergola
            </button>
            <button
              type="button"
              onClick={() => onSelectSystem('amber')}
              className="text-left font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors cursor-pointer"
            >
              Amber Veranda-Systeme
            </button>
            <button
              type="button"
              onClick={() => onSelectSystem('zircon')}
              className="text-left font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors cursor-pointer"
            >
              Zircon Cube Veranda
            </button>
            <button
              type="button"
              onClick={() => onSelectSystem('lapis')}
              className="text-left font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors cursor-pointer"
            >
              Lapis Schiebeglasdach
            </button>
            <button
              type="button"
              onClick={() => onSelectSystem('solar-veranda')}
              className="text-left font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors cursor-pointer"
            >
              Solar Veranda &amp; Carport
            </button>
          </div>

          <div className="flex flex-col gap-1.5">
            <h4 className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-white mb-2">
              ARCHITEKTURSYSTEME
            </h4>
            <button
              type="button"
              onClick={() => onSelectSystem('artos')}
              className="text-left font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors cursor-pointer"
            >
              Artos Schiebesysteme
            </button>
            <button
              type="button"
              onClick={() => onSelectSystem('nepal')}
              className="text-left font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors cursor-pointer"
            >
              Nepal Faltanlagen
            </button>
            <button
              type="button"
              onClick={() => onSelectSystem('logan')}
              className="text-left font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors cursor-pointer"
            >
              Logan Vertikal-Schiebefenster
            </button>
            <button
              type="button"
              onClick={() => onSelectSystem('hekla')}
              className="text-left font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors cursor-pointer"
            >
              Hekla Tür- &amp; Fenstersysteme
            </button>
            <button
              type="button"
              onClick={() => {
                const el = document.querySelector('#mimari');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                onOpenComplementary();
              }}
              className="text-left font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors cursor-pointer"
            >
              Ural, Bromo, Ida &amp; Toros
            </button>
          </div>

          <div className="flex flex-col gap-1.5">
            <h4 className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-white mb-2">
              KONTAKT &amp; SHOWROOM
            </h4>
            <p className="font-body text-[13px] text-light-on-primary-container">
              Zentraler Showroom Deutschland
            </p>
            <a
              href="mailto:info@amanossystem.de"
              className="font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors"
            >
              info@amanossystem.de
            </a>
            <a
              href="tel:+49000000000"
              className="font-body text-[13px] text-light-on-primary-container hover:text-white transition-colors font-mono tabular-nums"
            >
              +49 (0) 000 000 00 00
            </a>
            <a
              href="https://wa.me/49000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-[14px] font-bold text-white mt-2 inline-flex items-center gap-1 hover:underline"
            >
              <span>Kontakt per WhatsApp</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-[13px] text-light-on-primary-container">
            © 2026 Amanos System GmbH. Alle Rechte vorbehalten.
          </p>
          <div className="flex items-center gap-2 font-body text-[13px] text-light-on-primary-container">
            <button
              type="button"
              onClick={() => setLegalModal('impressum')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Impressum
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setLegalModal('datenschutz')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Datenschutz (DSGVO)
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
                {legalModal === 'impressum' ? 'Impressum' : 'Datenschutz (DSGVO)'}
              </h3>
              <button
                type="button"
                aria-label="Fenster schließen"
                onClick={() => setLegalModal(null)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-sm border border-light-outline-variant hover:bg-light-surface-container-low cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            {legalModal === 'impressum' ? (
              <div className="font-body text-[14px] leading-[21px] text-light-on-surface-variant flex flex-col gap-2">
                <p>
                  <strong className="text-light-on-surface">Amanos System GmbH</strong>
                  <br />
                  Zentraler Showroom &amp; Projektleitung Deutschland
                </p>
                <p>
                  E-Mail: info@amanossystem.de
                  <br />
                  Telefon: +49 (0) 000 000 00 00
                </p>
                <p>
                  Alle Aluminium-Verandasysteme, Bioklimatik Pergolen und Architektursysteme werden
                  gemäß geltenden CE- und deutschen EN-Normen geplant und durch zertifizierte
                  Montageteams installiert.
                </p>
              </div>
            ) : (
              <div className="font-body text-[14px] leading-[21px] text-light-on-surface-variant flex flex-col gap-2">
                <p>
                  Der Schutz Ihrer persönlichen Daten ist uns ein zentrales Anliegen. Wir
                  verarbeiten Ihre Daten ausschließlich auf Grundlage der gesetzlichen Bestimmungen
                  (DSGVO, TKG).
                </p>
                <p>
                  Wenn Sie per Formular oder E-Mail Kontakt mit uns aufnehmen, werden Ihre
                  angegebenen Daten zwecks Bearbeitung der Anfrage und für den Fall von
                  Anschlussfragen gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung
                  weiter.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
