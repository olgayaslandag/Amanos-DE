'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';

export const CONSENT_KEY = 'amanos-cookie-consent';
export const CONSENT_EVENT = 'amanos:consent-change';

type Decision = 'accepted' | 'declined' | null;

function readDecision(): Decision {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === 'accepted' || value === 'declined' ? value : null;
  } catch {
    return null;
  }
}

/** Removes the stored decision and shows the banner again. */
export function reopenCookieConsent() {
  try {
    localStorage.removeItem(CONSENT_KEY);
  } catch {
    // storage unavailable — banner state resets for this visit only
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export default function CookieConsent() {
  const { t } = useI18n();
  const [decision, setDecision] = useState<Decision>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const sync = () => {
      const next = readDecision();
      setDecision(next);
      if (next) document.documentElement.dataset.consent = next;
      else {
        delete document.documentElement.dataset.consent;
        setDismissed(false);
      }
    };
    sync();
    const stored = readDecision();
    if (stored) document.documentElement.dataset.consent = stored;
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  const decide = (value: Exclude<Decision, null>) => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // storage unavailable — hide the banner for this visit
    }
    setDecision(value);
    document.documentElement.dataset.consent = value;
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  if (decision || dismissed) return null;

  return (
    <aside
      role="dialog"
      aria-label={t.cookieBanner.label}
      className="fixed inset-x-6 bottom-6 z-[1100] pointer-events-none"
    >
      <div className="w-full max-w-[980px] mx-auto p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-7 bg-white border border-light-outline-variant rounded-2xl shadow-[0_18px_50px_rgba(6,22,37,0.18)] pointer-events-auto">
        <div className="flex items-start gap-3.5">
          <span
            aria-hidden="true"
            className="w-[34px] h-[34px] flex-none grid place-items-center text-light-secondary border border-light-outline-variant rounded-full"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M20.5 12.5a8.5 8.5 0 1 1-9-9 3.5 3.5 0 0 0 9 9Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="8.5" cy="13" r="1" fill="currentColor" />
              <circle cx="12" cy="17" r="1" fill="currentColor" />
              <circle cx="14" cy="9" r="1" fill="currentColor" />
            </svg>
          </span>
          <div>
            <strong className="block mb-1.5 font-headline text-[14px] text-light-on-surface">
              {t.cookieBanner.title}
            </strong>
            <p className="max-w-[650px] font-body text-[12px] leading-[1.6] text-light-on-surface-variant">
              {t.cookieBanner.body}{' '}
              <Link
                href="/cerez-politikasi"
                className="text-light-secondary font-bold hover:underline"
              >
                {t.cookieBanner.policyLink}
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="flex flex-none items-center gap-2.5 self-end sm:self-auto">
          <button
            type="button"
            onClick={() => decide('declined')}
            className="min-h-[42px] px-[17px] rounded-[22px] font-label text-[11px] font-bold text-light-on-surface-variant bg-white border border-light-outline-variant hover:text-light-on-surface transition-colors cursor-pointer"
          >
            {t.cookieBanner.reject}
          </button>
          <button
            type="button"
            onClick={() => decide('accepted')}
            className="min-h-[42px] px-[17px] rounded-[22px] font-label text-[11px] font-bold text-white bg-light-secondary border border-light-secondary hover:bg-light-secondary-container transition-colors cursor-pointer"
          >
            {t.cookieBanner.accept}
          </button>
        </div>
      </div>
    </aside>
  );
}
