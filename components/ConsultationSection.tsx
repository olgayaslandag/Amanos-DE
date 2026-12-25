'use client';

import { useState } from 'react';
import { CheckCircle2, AlertCircle, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { COMPANY } from '@/lib/company';
import { openQuoteModal } from './QuoteModal';

interface ConsultationSectionProps {
  selectedSystem?: string;
  onSystemChange?: (system: string) => void;
  sectionId?: string;
  selectedModel?: string;
  onModelChange?: (model: string) => void;
}

interface ContactFormState {
  name: string;
  phone: string;
  email: string;
  message: string;
  privacyAccepted: boolean;
}

interface ContactFormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  privacyAccepted?: string;
}

const LABEL = 'font-label text-[12px] font-bold text-light-on-surface';

function fieldClass(hasError: boolean) {
  return `w-full px-3.5 py-2.5 rounded-sm border bg-light-surface-container-lowest text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none ${
    hasError
      ? 'border-light-error'
      : 'border-light-outline-variant focus:border-light-secondary'
  }`;
}

export default function ConsultationSection({
  sectionId,
}: ConsultationSectionProps) {
  const { t } = useI18n();

  const [form, setForm] = useState<ContactFormState>({
    name: '',
    phone: '',
    email: '',
    message: '',
    privacyAccepted: false,
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: ContactFormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = t.consultation.errors.name;
    }
    const phoneDigits = form.phone.replace(/[^\d]/g, '');
    if (phoneDigits.length < 6) {
      nextErrors.phone = t.consultation.errors.phone;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = t.consultation.errors.email;
    }
    if (!form.message.trim()) {
      nextErrors.message = t.contactForm.messageError;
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
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrors({});
    setForm({
      name: '',
      phone: '',
      email: '',
      message: '',
      privacyAccepted: false,
    });
  };

  return (
    <section
      id={sectionId ?? 'iletisim'}
      className="bg-light-surface-container-lowest border-t border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info & Showroom Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                {t.contactForm.eyebrow}
              </span>
              <h2 className="font-headline text-[24px] leading-[30px] lg:text-[32px] lg:leading-[38px] font-bold tracking-[-0.5px] text-light-on-surface text-balance">
                {t.contactForm.title}
              </h2>
              <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant">
                {t.contactForm.desc}
              </p>
            </div>

            <div className="border border-light-outline-variant rounded-md p-6 bg-light-surface flex flex-col gap-4">
              <h3 className="font-headline text-[16px] font-bold text-light-on-surface">
                {t.consultation.contactTitle}
              </h3>

              <div className="flex flex-col gap-3 text-[14px] text-light-on-surface-variant">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-light-secondary shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    {t.consultation.showroomLine}
                    <br />
                    Porschestraße 1, 38465 Brome
                  </span>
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

              <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-3">
                <a
                  href={COMPANY.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-label text-[14px] font-bold text-light-secondary hover:underline self-start"
                >
                  <span>{t.consultation.whatsapp}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => openQuoteModal()}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm border border-light-secondary text-light-secondary font-label text-[13px] font-bold hover:bg-light-secondary hover:text-white transition-colors self-start cursor-pointer"
                >
                  <span>{t.contactForm.quoteCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Contact Form Column */}
          <div className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded-md p-6 sm:p-8">
            {submitted ? (
              <div className="flex flex-col gap-5 py-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-mono text-[12px] font-medium text-emerald-800 uppercase">
                      {t.contactForm.confirmed}
                    </span>
                    <h3 className="font-headline text-[22px] font-bold text-light-on-surface mt-1">
                      {t.contactForm.thanks(form.name)}
                    </h3>
                    <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant mt-1">
                      {t.contactForm.bodyEmail(form.email)}
                    </p>
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-label text-[13px] font-bold text-light-on-surface hover:bg-light-surface-container-low transition-colors cursor-pointer"
                  >
                    {t.contactForm.another}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className={LABEL}>
                    {t.contactForm.name}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder={t.contactForm.namePh}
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-phone" className={LABEL}>
                      {t.contactForm.phone}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder={t.contactForm.phonePh}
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

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-email" className={LABEL}>
                      {t.contactForm.email}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder={t.contactForm.emailPh}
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
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className={LABEL}>
                    {t.contactForm.message}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    placeholder={t.contactForm.messagePh}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    className={fieldClass(!!errors.message)}
                  />
                  {errors.message && (
                    <span className="inline-flex items-center gap-1 text-[12px] text-light-error">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {errors.message}
                    </span>
                  )}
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
                    <span>{t.contactForm.submit}</span>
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
