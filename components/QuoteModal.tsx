'use client';

import { useEffect, useState } from 'react';
import { X, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { OUTDOOR_SYSTEMS, ARCHITECTURAL_SYSTEMS, localizeSystems } from '@/lib/amanos-data';
import { useI18n } from '@/lib/i18n';

export const QUOTE_MODAL_EVENT = 'amanos:open-quote';

export interface OpenQuoteOptions {
  system?: string;
  model?: string;
}

export function openQuoteModal(options?: OpenQuoteOptions) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<OpenQuoteOptions>(QUOTE_MODAL_EVENT, { detail: options ?? {} }));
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

export default function QuoteModal() {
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

  const [isOpen, setIsOpen] = useState(false);
  const [selectedSystem, setSelectedSystem] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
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

  const activeSystem = systemOptions.includes(selectedSystem)
    ? selectedSystem
    : systemOptions[0];
  const selectedSeries = systems.find((s) => s.title === activeSystem);
  const modelOptions = selectedSeries?.subModels ?? [];
  const activeModel = modelOptions.some((m) => m.title === selectedModel)
    ? selectedModel
    : '';

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<OpenQuoteOptions>).detail ?? {};
      setSelectedSystem(detail.system ?? '');
      setSelectedModel(detail.model ?? '');
      setSubmittedRefId(null);
      setErrors({});
      setIsOpen(true);
    };
    window.addEventListener(QUOTE_MODAL_EVENT, onOpen);
    return () => window.removeEventListener(QUOTE_MODAL_EVENT, onOpen);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('quote') === '1') {
      const sys = params.get('system') ?? '';
      const mdl = params.get('model') ?? '';
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time URL query trigger
      setSelectedSystem(sys);
      setSelectedModel(mdl);
      setIsOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const handleClose = () => setIsOpen(false);

  const handleSystemChange = (next: string) => {
    setSelectedSystem(next);
    setSelectedModel('');
  };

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

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-[1050] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-light-primary/75 backdrop-blur-xs"
      />
      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded-md shadow-2xl">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-light-surface-container-lowest border-b border-light-outline-variant px-6 py-5 flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
              {t.consultation.form.submit}
            </span>
            <h2
              id="quote-modal-title"
              className="font-headline text-[20px] leading-[26px] sm:text-[22px] sm:leading-[28px] font-bold text-light-on-surface"
            >
              {t.consultation.title}
            </h2>
          </div>
          <button
            type="button"
            aria-label={t.footer.closeModal}
            onClick={handleClose}
            className="w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-sm border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 bg-light-surface">
          {submittedRefId ? (
            <div className="flex flex-col gap-5 py-2">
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

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-label text-[13px] font-bold text-light-on-surface hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  {t.consultation.success.another}
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-5 py-2.5 rounded-sm bg-light-secondary text-white font-label text-[13px] font-bold hover:bg-light-secondary-container transition-colors cursor-pointer"
                >
                  {t.footer.closeModal}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
                {t.consultation.desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="quote-system" className={LABEL}>
                    {t.consultation.form.system}
                  </label>
                  <select
                    id="quote-system"
                    value={activeSystem}
                    onChange={(e) => handleSystemChange(e.target.value)}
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
                    <label htmlFor="quote-model" className={LABEL}>
                      {t.consultation.form.model}
                    </label>
                    <select
                      id="quote-model"
                      value={activeModel}
                      onChange={(e) => setSelectedModel(e.target.value)}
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
                  <label htmlFor="quote-sector" className={LABEL}>
                    {t.consultation.form.sector}
                  </label>
                  <select
                    id="quote-sector"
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
                  <label htmlFor="quote-dimensions" className={LABEL}>
                    {t.consultation.form.dimensions}
                  </label>
                  <input
                    id="quote-dimensions"
                    type="text"
                    placeholder={t.consultation.form.dimensionsPh}
                    value={form.dimensions}
                    onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                    className={FIELD}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="quote-ral" className={LABEL}>
                    {t.consultation.form.ral}
                  </label>
                  <select
                    id="quote-ral"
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
                  <label htmlFor="quote-name" className={LABEL}>
                    {t.consultation.form.name}
                  </label>
                  <input
                    id="quote-name"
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
                  <label htmlFor="quote-postal" className={LABEL}>
                    {t.consultation.form.postal}
                  </label>
                  <input
                    id="quote-postal"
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
                  <label htmlFor="quote-email" className={LABEL}>
                    {t.consultation.form.email}
                  </label>
                  <input
                    id="quote-email"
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
                  <label htmlFor="quote-phone" className={LABEL}>
                    {t.consultation.form.phone}
                  </label>
                  <input
                    id="quote-phone"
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
                <label htmlFor="quote-message" className={LABEL}>
                  {t.consultation.form.message}
                </label>
                <textarea
                  id="quote-message"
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

              <div className="pt-1 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-label text-[14px] font-bold text-light-on-surface hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  {t.footer.closeModal}
                </button>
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
  );
}
