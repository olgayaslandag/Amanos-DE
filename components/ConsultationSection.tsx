'use client';

import { useState } from 'react';
import { CheckCircle2, AlertCircle, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { OUTDOOR_SYSTEMS, ARCHITECTURAL_SYSTEMS, localizeSystems } from '@/lib/amanos-data';
import { useI18n } from '@/lib/i18n';
import { COMPANY } from '@/lib/company';

interface ConsultationSectionProps {
  selectedSystem: string;
  onSystemChange: (system: string) => void;
  sectionId?: string;
  selectedModel?: string;
  onModelChange?: (model: string) => void;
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

const FIELD =
  'w-full px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-secondary';
const LABEL = 'font-label text-[12px] font-bold text-light-on-surface';

function fieldClass(hasError: boolean) {
  return `w-full px-3.5 py-2.5 rounded-sm border bg-light-surface-container-lowest text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none ${
    hasError
      ? 'border-light-error'
      : 'border-light-outline-variant focus:border-light-secondary'
  }`;
}

export default function ConsultationSection({
  selectedSystem,
  onSystemChange,
  sectionId,
  selectedModel = '',
  onModelChange,
}: ConsultationSectionProps) {
  const { t } = useI18n();
  const systems = localizeSystems([...OUTDOOR_SYSTEMS, ...ARCHITECTURAL_SYSTEMS], t);

  const systemOptions = [
    ...systems.map((s) => s.title),
    t.consultation.systemGeneral,
    t.consultation.systemCatalog,
    t.referencesSection.requestCta,
  ];
  const sectorOptions = t.consultation.sectorOptions;
  const ralOptions = t.consultation.ralOptions;

  const selectedSeries = systems.find((s) => s.title === selectedSystem);
  const modelOptions = selectedSeries?.subModels ?? [];
  const activeModel = modelOptions.some((m) => m.title === selectedModel)
    ? selectedModel
    : modelOptions[0]?.title ?? '';

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    postalCity: '',
    sector: sectorOptions[0],
    dimensions: '',
    ralColor: ralOptions[0],
    message: '',
    privacyAccepted: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);

  // Keep the select showing a valid value when the language changes.
  const activeSystem = systemOptions.includes(selectedSystem)
    ? selectedSystem
    : systemOptions[0];

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = t.consultation.errors.name;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = t.consultation.errors.email;
    }
    const phoneDigits = form.phone.replace(/[^\d]/g, '');
    if (phoneDigits.length < 6) {
      nextErrors.phone = t.consultation.errors.phone;
    }
    if (!form.privacyAccepted) {
      nextErrors.privacyAccepted = t.consultation.errors.privacy;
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
      id={sectionId ? 'konfigurator' : 'iletisim'}
      className="bg-light-surface-container-lowest border-t border-light-outline-variant"
      style={sectionId ? undefined : { display: 'none' }}
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info & Showroom Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                {t.consultation.eyebrow}
              </span>
              <h2 className="font-headline text-[24px] leading-[30px] lg:text-[32px] lg:leading-[38px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
                {t.consultation.title}
              </h2>
              <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
                {t.consultation.desc}
              </p>
            </div>

            <div className="border border-light-outline-variant rounded-md p-6 bg-light-surface flex flex-col gap-4">
              <h3 className="font-headline text-[16px] font-bold text-light-on-surface">
                {t.consultation.contactTitle}
              </h3>

              <div className="flex flex-col gap-3 text-[14px] text-light-on-surface-variant">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-light-secondary shrink-0 mt-1" aria-hidden="true" />
                  <span>{t.consultation.showroomLine}</span>
                </div>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3 hover:text-light-secondary transition-colors"
                >
                  <Mail className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                  <span>{COMPANY.email}</span>
                </a>
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-3 hover:text-light-secondary transition-colors font-mono tabular-nums"
                >
                  <Phone className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                  <span>{COMPANY.phone}</span>
                </a>
              </div>

              <div className="pt-3 border-t border-light-outline-variant">
                <a
                  href={COMPANY.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-label text-[14px] font-bold text-light-secondary hover:underline"
                >
                  <span>{t.consultation.whatsapp}</span>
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
                      {t.consultation.success.confirmed} · {submittedRefId}
                    </span>
                    <h3 className="font-headline text-[22px] font-bold text-light-on-surface mt-1">
                      {t.consultation.success.thanks(form.name)}
                    </h3>
                    <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant mt-1">
                      {t.consultation.success.bodyEmail(form.email)}
                    </p>
                  </div>
                </div>

                <div className="border border-light-outline-variant bg-light-surface-container-lowest rounded-sm p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                  <div>
                    <span className="block text-light-on-surface-variant">
                      {t.consultation.success.system}
                    </span>
                    <span className="font-bold text-light-on-surface">
                      {activeSystem}
                      {activeModel ? ` · ${activeModel}` : ''}
                    </span>
                  </div>
                  <div>
                    <span className="block text-light-on-surface-variant">
                      {t.consultation.success.sector}
                    </span>
                    <span className="font-bold text-light-on-surface">{form.sector}</span>
                  </div>
                  <div>
                    <span className="block text-light-on-surface-variant">
                      {t.consultation.success.dimensions}
                    </span>
                    <span className="font-mono text-light-on-surface tabular-nums">
                      {form.dimensions || t.consultation.success.dimensionsFallback}
                    </span>
                  </div>
                  <div>
                    <span className="block text-light-on-surface-variant">
                      {t.consultation.success.ral}
                    </span>
                    <span className="font-bold text-light-on-surface">{form.ralColor}</span>
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-label text-[13px] font-bold text-light-on-surface hover:bg-light-surface-container-low transition-colors cursor-pointer"
                  >
                    {t.consultation.success.another}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-system" className={LABEL}>
                      {t.consultation.form.system}
                    </label>
                    <select
                      id="contact-system"
                      value={activeSystem}
                      onChange={(e) => onSystemChange(e.target.value)}
                      className={FIELD}
                    >
                      {systemOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {modelOptions.length > 0 && (
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-model" className={LABEL}>
                        {t.consultation.form.model}
                      </label>
                      <select
                        id="contact-model"
                        value={activeModel}
                        onChange={(e) => onModelChange?.(e.target.value)}
                        className={FIELD}
                      >
                        <option value="">{t.consultation.form.modelAny}</option>
                        {modelOptions.map((m) => (
                          <option key={m.id} value={m.title}>
                            {m.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-sector" className={LABEL}>
                      {t.consultation.form.sector}
                    </label>
                    <select
                      id="contact-sector"
                      value={form.sector}
                      onChange={(e) => setForm({ ...form, sector: e.target.value })}
                      className={FIELD}
                    >
                      {sectorOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-dimensions" className={LABEL}>
                      {t.consultation.form.dimensions}
                    </label>
                    <input
                      id="contact-dimensions"
                      type="text"
                      placeholder={t.consultation.form.dimensionsPh}
                      value={form.dimensions}
                      onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                      className={FIELD}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-ral" className={LABEL}>
                      {t.consultation.form.ral}
                    </label>
                    <select
                      id="contact-ral"
                      value={form.ralColor}
                      onChange={(e) => setForm({ ...form, ralColor: e.target.value })}
                      className={FIELD}
                    >
                      {ralOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-name" className={LABEL}>
                      {t.consultation.form.name}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder={t.consultation.form.namePh}
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      className={fieldClass(!!errors.name)}
                    />
                    {errors.name && (
                      <span className="inline-flex items-center gap-1 text-[12px] text-light-error">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-postal" className={LABEL}>
                      {t.consultation.form.postal}
                    </label>
                    <input
                      id="contact-postal"
                      type="text"
                      placeholder={t.consultation.form.postalPh}
                      value={form.postalCity}
                      onChange={(e) => setForm({ ...form, postalCity: e.target.value })}
                      className={FIELD}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-email" className={LABEL}>
                      {t.consultation.form.email}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder={t.consultation.form.emailPh}
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      className={fieldClass(!!errors.email)}
                    />
                    {errors.email && (
                      <span className="inline-flex items-center gap-1 text-[12px] text-light-error">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-phone" className={LABEL}>
                      {t.consultation.form.phone}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder={t.consultation.form.phonePh}
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      className={fieldClass(!!errors.phone)}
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
                  <label htmlFor="contact-message" className={LABEL}>
                    {t.consultation.form.message}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    placeholder={t.consultation.form.messagePh}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={FIELD}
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
                      {t.consultation.form.privacy}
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
                    <span>{t.consultation.form.submit}</span>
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
