'use client';

import { useState } from 'react';
import { CheckCircle2, AlertCircle, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { OUTDOOR_SYSTEMS, ARCHITECTURAL_SYSTEMS, COMPLEMENTARY_SERIES } from '@/lib/amanos-data';

interface ConsultationSectionProps {
  selectedSystem: string;
  onSystemChange: (system: string) => void;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  postalCity: string;
  sector: string;
  dimensions: string;
  ralColor: string;
  message: string;
  privacyAccepted: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  privacyAccepted?: string;
}

const SYSTEM_OPTIONS = [
  ...OUTDOOR_SYSTEMS.map((s) => s.title),
  ...ARCHITECTURAL_SYSTEMS.map((s) => s.title),
  ...COMPLEMENTARY_SERIES.map((s) => s.name),
  'Outdoor-Systeme (Allgemein)',
  'Katalog & Preisliste (Architektursysteme)',
  'Referenzprojekt anfragen',
];

const SECTOR_OPTIONS = [
  'Villa / Einfamilienhaus',
  'Café / Restaurant',
  'Hotel / Gewerbeprojekt',
  'Architekturbüro / Bauträger',
];

const RAL_OPTIONS = [
  'RAL 7016 Anthrazitgrau (Standard)',
  'RAL 9005 Tiefschwarz Matt',
  'DB 703 Eisenglimmer',
  'RAL 9016 Verkehrsweiß',
  'Individuelle RAL-Wunschfarbe',
];

export default function ConsultationSection({
  selectedSystem,
  onSystemChange,
}: ConsultationSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    postalCity: '',
    sector: 'Villa / Einfamilienhaus',
    dimensions: '',
    ralColor: 'RAL 7016 Anthrazitgrau (Standard)',
    message: '',
    privacyAccepted: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Bitte geben Sie Ihren Namen oder Firmennamen an.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
    }
    const phoneDigits = form.phone.replace(/[^\d]/g, '');
    if (phoneDigits.length < 6) {
      nextErrors.phone = 'Bitte geben Sie eine erreichbare Telefonnummer an.';
    }
    if (!form.privacyAccepted) {
      nextErrors.privacyAccepted =
        'Bitte bestätigen Sie die Verarbeitung gemäß DSGVO zur Bearbeitung Ihrer Anfrage.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const timestampPart = String(Date.now()).slice(-5);
    setSubmittedRefId(`AMS-2026-${timestampPart}`);
  };

  const handleReset = () => {
    setSubmittedRefId(null);
    setErrors({});
    setForm((prev) => ({
      ...prev,
      name: '',
      email: '',
      phone: '',
      postalCity: '',
      dimensions: '',
      message: '',
      privacyAccepted: false,
    }));
  };

  return (
    <section
      id="iletisim"
      className="bg-light-surface-container-lowest border-t border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info & Showroom Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                SHOWROOM &amp; FACHBERATUNG
              </span>
              <h2 className="font-headline text-[24px] leading-[30px] lg:text-[32px] lg:leading-[38px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
                Festpreisangebot &amp; Vor-Ort-Aufmaß anfordern
              </h2>
              <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
                Teilen Sie uns Ihr Wunschsystem und ungefähre Maße mit. Unser Projektteam meldet
                sich innerhalb von 24 Stunden zur Terminvereinbarung für Ihr kostenloses
                Laser-Aufmaß.
              </p>
            </div>

            <div className="border border-light-outline-variant rounded-md p-6 bg-light-surface flex flex-col gap-4">
              <h3 className="font-headline text-[16px] font-bold text-light-on-surface">
                Direkter Kontakt Deutschland
              </h3>

              <div className="flex flex-col gap-3 text-[14px] text-light-on-surface-variant">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-light-secondary shrink-0 mt-1" aria-hidden="true" />
                  <span>Zentraler Showroom Deutschland · Ausstellung &amp; Musterberatung</span>
                </div>
                <a
                  href="mailto:info@amanossystem.de"
                  className="flex items-center gap-3 hover:text-light-secondary transition-colors"
                >
                  <Mail className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                  <span>info@amanossystem.de</span>
                </a>
                <a
                  href="tel:+49000000000"
                  className="flex items-center gap-3 hover:text-light-secondary transition-colors font-mono tabular-nums"
                >
                  <Phone className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                  <span>+49 (0) 000 000 00 00</span>
                </a>
              </div>

              <div className="pt-3 border-t border-light-outline-variant">
                <a
                  href="https://wa.me/49000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-label text-[14px] font-bold text-light-secondary hover:underline"
                >
                  <span>Direkt per WhatsApp anfragen</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded-md p-6 sm:p-8">
            {submittedRefId ? (
              <div className="flex flex-col gap-5 py-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-mono text-[12px] font-medium text-emerald-800 uppercase">
                      ANFRAGE BESTÄTIGT · {submittedRefId}
                    </span>
                    <h3 className="font-headline text-[22px] font-bold text-light-on-surface mt-1">
                      Vielen Dank, {form.name}
                    </h3>
                    <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant mt-1">
                      Ihre Projektanfrage wurde erfolgreich übermittelt. Wir senden Ihnen eine
                      Bestätigung an <strong className="text-light-on-surface">{form.email}</strong>{' '}
                      und setzen uns kurzfristig telefonisch mit Ihnen in Verbindung.
                    </p>
                  </div>
                </div>

                <div className="border border-light-outline-variant bg-light-surface-container-lowest rounded-sm p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                  <div>
                    <span className="block text-light-on-surface-variant">Gewähltes System</span>
                    <span className="font-bold text-light-on-surface">{selectedSystem}</span>
                  </div>
                  <div>
                    <span className="block text-light-on-surface-variant">Einsatzbereich</span>
                    <span className="font-bold text-light-on-surface">{form.sector}</span>
                  </div>
                  <div>
                    <span className="block text-light-on-surface-variant">Ungefähre Maße</span>
                    <span className="font-mono text-light-on-surface tabular-nums">
                      {form.dimensions || 'Vor-Ort-Aufmaß gewünscht'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-light-on-surface-variant">RAL-Farbton</span>
                    <span className="font-bold text-light-on-surface">{form.ralColor}</span>
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-label text-[13px] font-bold text-light-on-surface hover:bg-light-surface-container-low transition-colors cursor-pointer"
                  >
                    Weitere Projektanfrage stellen
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-system"
                      className="font-label text-[12px] font-bold text-light-on-surface"
                    >
                      Gewünschtes System
                    </label>
                    <select
                      id="contact-system"
                      value={selectedSystem}
                      onChange={(e) => onSystemChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-[14px] text-light-on-surface focus:outline-none focus:border-light-secondary"
                    >
                      {SYSTEM_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-sector"
                      className="font-label text-[12px] font-bold text-light-on-surface"
                    >
                      Einsatzbereich
                    </label>
                    <select
                      id="contact-sector"
                      value={form.sector}
                      onChange={(e) => setForm({ ...form, sector: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-[14px] text-light-on-surface focus:outline-none focus:border-light-secondary"
                    >
                      {SECTOR_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-dimensions"
                      className="font-label text-[12px] font-bold text-light-on-surface"
                    >
                      Ungefähre Maße (Breite × Tiefe in m)
                    </label>
                    <input
                      id="contact-dimensions"
                      type="text"
                      placeholder="z. B. 6,0 m × 4,0 m"
                      value={form.dimensions}
                      onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-secondary"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-ral"
                      className="font-label text-[12px] font-bold text-light-on-surface"
                    >
                      Profilfarbe (RAL-Standard)
                    </label>
                    <select
                      id="contact-ral"
                      value={form.ralColor}
                      onChange={(e) => setForm({ ...form, ralColor: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-[14px] text-light-on-surface focus:outline-none focus:border-light-secondary"
                    >
                      {RAL_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="font-label text-[12px] font-bold text-light-on-surface"
                    >
                      Vor- und Nachname / Firma *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Max Mustermann"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-sm border bg-light-surface-container-lowest text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none ${
                        errors.name
                          ? 'border-light-error'
                          : 'border-light-outline-variant focus:border-light-secondary'
                      }`}
                    />
                    {errors.name && (
                      <span className="inline-flex items-center gap-1 text-[12px] text-light-error">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-postal"
                      className="font-label text-[12px] font-bold text-light-on-surface"
                    >
                      PLZ / Projektstandort
                    </label>
                    <input
                      id="contact-postal"
                      type="text"
                      placeholder="z. B. 60311 Frankfurt am Main"
                      value={form.postalCity}
                      onChange={(e) => setForm({ ...form, postalCity: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-secondary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="font-label text-[12px] font-bold text-light-on-surface"
                    >
                      E-Mail-Adresse *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="name@beispiel.de"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-sm border bg-light-surface-container-lowest text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none ${
                        errors.email
                          ? 'border-light-error'
                          : 'border-light-outline-variant focus:border-light-secondary'
                      }`}
                    />
                    {errors.email && (
                      <span className="inline-flex items-center gap-1 text-[12px] text-light-error">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="font-label text-[12px] font-bold text-light-on-surface"
                    >
                      Telefonnummer *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder="+49 170 0000000"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-sm border bg-light-surface-container-lowest text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none ${
                        errors.phone
                          ? 'border-light-error'
                          : 'border-light-outline-variant focus:border-light-secondary'
                      }`}
                    />
                    {errors.phone && (
                      <span className="inline-flex items-center gap-1 text-[12px] text-light-error">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.phone}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="font-label text-[12px] font-bold text-light-on-surface"
                  >
                    Projektbeschreibung &amp; Wünsche (optional)
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    placeholder="z. B. Terrassenüberdachung mit integrierten LED-Spots und seitlichem Windschutz..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-secondary"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="inline-flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.privacyAccepted}
                      onChange={(e) => {
                        setForm({ ...form, privacyAccepted: e.target.checked });
                        if (errors.privacyAccepted) {
                          setErrors({ ...errors, privacyAccepted: undefined });
                        }
                      }}
                      className="mt-0.5 w-4 h-4 rounded-sm border-light-outline-variant text-light-secondary focus:ring-light-secondary"
                    />
                    <span className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                      Ich stimme zu, dass meine Angaben zur Bearbeitung meiner Beratungs- und
                      Angebotsanfrage gemäß DSGVO verarbeitet werden.
                    </span>
                  </label>
                  {errors.privacyAccepted && (
                    <span className="inline-flex items-center gap-1 text-[12px] text-light-error">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.privacyAccepted}
                    </span>
                  )}
                </div>

                <div className="pt-1 flex items-center justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-secondary text-white font-label text-[14px] font-bold hover:bg-light-secondary-container transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Kostenloses Angebot anfordern</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
