'use client';

import { createContext, useContext, useMemo, useState, useEffect, ReactNode } from 'react';
import { de, type Dict } from './locales/de';
import { toLocalizedPath } from './urls';
import { en } from './locales/en';
import { tr } from './locales/tr';

export type Lang = 'de' | 'en' | 'tr';

const DICTS: Record<Lang, Dict> = { de, en, tr };

export const LANGS: { code: Lang; label: string; short: string }[] = [
  { code: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'tr', label: 'Türkçe', short: 'TR' },
];

interface I18nCtx {
  lang: Lang;
  t: Dict;
  setLang: (lang: Lang) => void;
}

const Ctx = createContext<I18nCtx | null>(null);

function readStoredLang(): Lang {
  try {
    const stored = localStorage.getItem('amanos-lang') as Lang | null;
    if (stored && stored in DICTS) return stored;
  } catch {
    // storage unavailable (private mode, blocked cookies) — fall back to German
  }
  return 'de';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('de');

  // Read after mount, not in the initializer: a language read during the first
  // client render would not match the server HTML.
  useEffect(() => {
    const stored = readStoredLang();
    document.documentElement.lang = stored;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLangState(stored);

    // The URL carries the language (/de/..., /en/..., /tr/...). If the path
    // language differs from the stored preference, the URL wins.
    const seg = window.location.pathname.split('/')[1] as Lang | undefined;
    if (seg && seg in DICTS && seg !== stored) {
       
      setLangState(seg);
      document.documentElement.lang = seg;
    }
  }, []);

  const value = useMemo<I18nCtx>(
    () => ({
      lang,
      t: DICTS[lang],
      setLang: (next) => {
        setLangState(next);
        try {
          localStorage.setItem('amanos-lang', next);
        } catch {
          // storage unavailable — language still applies for this visit
        }
        document.documentElement.lang = next;
        // Navigate to the equivalent localized URL (keeps query string).
        const target = toLocalizedPath(window.location.pathname, lang, next);
        if (target !== window.location.pathname) {
          window.history.replaceState(null, '', target + window.location.search);
        }
      },
    }),
    [lang]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
