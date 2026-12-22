import type { Lang } from './i18n';

/**
 * Localized URL structure. Every route is prefixed with the active language
 * (/de/..., /en/..., /tr/...) and the segment names are written in that
 * language (e.g. /de/ueber-uns, /en/about, /tr/hakkimizda).
 *
 * Link builders are used by every component so URLs stay consistent when
 * the UI language switches (I18nProvider also navigates to the equivalent
 * localized path — see lib/i18n.tsx).
 */

export const LANG_PREFIX: Record<Lang, string> = {
  de: '/de',
  en: '/en',
  tr: '/tr',
};

export const ROUTES = {
  de: {
    home: '/de',
    about: '/de/ueber-uns',
    outdoor: '/de/outdoor-systeme',
    architectural: '/de/architektursysteme',
    sectors: '/de/einsatzbereiche',
    references: '/de/referenzen',
    contact: '/de/kontakt',
    system: (id: string) => `/de/systeme/${id}`,
    privacy: '/de/datenschutz',
    cookies: '/de/cookies',
  },
  en: {
    home: '/en',
    about: '/en/about',
    outdoor: '/en/outdoor-systems',
    architectural: '/en/architectural-systems',
    sectors: '/en/applications',
    references: '/en/references',
    contact: '/en/contact',
    system: (id: string) => `/en/systems/${id}`,
    privacy: '/en/privacy',
    cookies: '/en/cookies',
  },
  tr: {
    home: '/tr',
    about: '/tr/hakkimizda',
    outdoor: '/tr/dis-mekan-sistemleri',
    architectural: '/tr/mimari-sistemler',
    sectors: '/tr/kullanim-alanlari',
    references: '/tr/referanslar',
    contact: '/tr/iletisim',
    system: (id: string) => `/tr/sistemler/${id}`,
    privacy: '/tr/gizlilik-politikasi',
    cookies: '/tr/cerez-politikasi',
  },
} as const;

export type RouteSet = (typeof ROUTES)[Lang];

export function routesFor(lang: Lang): RouteSet {
  return ROUTES[lang];
}

export function homeHref(lang: Lang): string {
  return ROUTES[lang].home;
}

/**
 * Segment aliases between languages. Keyed by segment; value is the same page
 * segment in the other language. Segments missing here (e.g. `/systeme/<id>`)
 * fall back to the home page of the target language, never to a 404.
 */
const SEGMENT_ALIASES: Record<string, Partial<Record<Lang, string>>> = {
  'ueber-uns': { en: 'about', tr: 'hakkimizda' },
  about: { de: 'ueber-uns', tr: 'hakkimizda' },
  hakkimizda: { de: 'ueber-uns', en: 'about' },
  'outdoor-systeme': { en: 'outdoor-systems', tr: 'dis-mekan-sistemleri' },
  'outdoor-systems': { de: 'outdoor-systeme', tr: 'dis-mekan-sistemleri' },
  'dis-mekan-sistemleri': { de: 'outdoor-systeme', en: 'outdoor-systems' },
  architektursysteme: { en: 'architectural-systems', tr: 'mimari-sistemler' },
  'architectural-systems': { de: 'architektursysteme', tr: 'mimari-sistemler' },
  'mimari-sistemler': { de: 'architektursysteme', en: 'architectural-systems' },
  einsatzbereiche: { en: 'applications', tr: 'kullanim-alanlari' },
  applications: { de: 'einsatzbereiche', tr: 'kullanim-alanlari' },
  'kullanim-alanlari': { de: 'einsatzbereiche', en: 'applications' },
  referenzen: { en: 'references', tr: 'referanslar' },
  references: { de: 'referenzen', tr: 'referanslar' },
  referanslar: { de: 'referenzen', en: 'references' },
  kontakt: { en: 'contact', tr: 'iletisim' },
  contact: { de: 'kontakt', tr: 'iletisim' },
  iletisim: { de: 'kontakt', en: 'contact' },
  datenschutz: { en: 'privacy', tr: 'gizlilik-politikasi' },
  privacy: { de: 'datenschutz', tr: 'gizlilik-politikasi' },
  'gizlilik-politikasi': { de: 'datenschutz', en: 'privacy' },
  cookies: { de: 'cookies', tr: 'cerez-politikasi' },
  'cerez-politikasi': { de: 'cookies', en: 'cookies' },
  systeme: { en: 'systems', tr: 'sistemler' },
  systems: { de: 'systeme', tr: 'sistemler' },
  sistemler: { de: 'systeme', en: 'systems' },
};

/** Equivalent path in another language (used by the language switcher). */
export function toLocalizedPath(pathname: string, from: Lang, to: Lang): string {
  if (from === to) return pathname;
  const fromPrefix = LANG_PREFIX[from];
  const toPrefix = LANG_PREFIX[to];
  if (pathname === fromPrefix || pathname === fromPrefix + '/') {
    return toPrefix;
  }
  if (pathname.startsWith(fromPrefix + '/')) {
    const rest = pathname.slice(fromPrefix.length); // '/segment/...' or '/'
    const [, firstSeg, secondSeg] = rest.split('/'); // '', seg, sub?
    const alias = firstSeg ? SEGMENT_ALIASES[firstSeg]?.[to] : undefined;
    if (alias) {
      // Detail pages keep their id: /de/systeme/tornado -> /en/systems/tornado
      return `${toPrefix}/${alias}${secondSeg ? `/${secondSeg}` : ''}`;
    }
    // Unknown segment in the target language -> don't land on a 404.
    return toPrefix;
  }
  return pathname;
}
