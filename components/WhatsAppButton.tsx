'use client';

import { useI18n } from '@/lib/i18n';
import { COMPANY } from '@/lib/company';

export default function WhatsAppButton() {
  const { t } = useI18n();
  const href = `${COMPANY.whatsapp}?text=${encodeURIComponent(t.consultation.whatsappPrefill)}`;

  // Always visible: a contact CTA is not tracking, so it must not depend on
  // the cookie decision. The consent banner (z-1100) sits above it while open.
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.consultation.whatsapp}
      title={t.consultation.whatsapp}
      className="fixed bottom-6 right-6 z-[1050] grid h-14 w-14 place-items-center rounded-full bg-light-secondary text-white shadow-[0_10px_30px_rgba(6,22,37,0.28)] transition-transform hover:scale-105 hover:bg-light-secondary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
    >
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
        <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.19-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.86 1.21 3.06c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
        <path d="M12.04 2.5c-5.23 0-9.48 4.25-9.48 9.48 0 1.67.44 3.3 1.27 4.74L2.5 21.5l4.9-1.29a9.44 9.44 0 0 0 4.64 1.21h.01c5.23 0 9.48-4.25 9.48-9.48a9.42 9.42 0 0 0-2.78-6.7 9.42 9.42 0 0 0-6.71-2.74Zm0 17.36h-.01a7.86 7.86 0 0 1-4-1.1l-.29-.17-2.98.78.8-2.9-.19-.3a7.83 7.83 0 0 1-1.2-4.19c0-4.34 3.53-7.87 7.88-7.87 2.1 0 4.08.82 5.56 2.31a7.82 7.82 0 0 1 2.3 5.57c0 4.34-3.54 7.87-7.87 7.87Z" />
      </svg>
    </a>
  );
}
