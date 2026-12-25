'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X, Globe, Check } from 'lucide-react';
import { useI18n, LANGS, type Lang } from '@/lib/i18n';
import { localizeSystems, OUTDOOR_SYSTEMS, ARCHITECTURAL_SYSTEMS } from '@/lib/amanos-data';
import { routesFor } from '@/lib/urls';
import { openQuoteModal } from './QuoteModal';

type DropdownKey = 'outdoor' | 'architectural' | 'company' | 'language' | null;

const NAV_LINK =
  'whitespace-nowrap shrink-0 uppercase tracking-wider font-label text-[14px] font-bold text-white hover:text-light-inverse-on-surface transition-colors duration-150 py-2';
const NAV_BTN = `${NAV_LINK} inline-flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-white`;

const PANEL_CLASS =
  'bg-light-surface-container-lowest border border-light-outline-variant border-t-2 border-t-light-secondary rounded-md shadow-xl p-2 flex flex-col';

const OVERLAY_PANEL =
  'fixed inset-0 z-[60] bg-light-primary/98 backdrop-blur-[4px] flex flex-col';

interface LanguageMenuProps {
  align: 'left' | 'right';
  lang: Lang;
  open: boolean;
  languageLabel: string;
  onToggle: (e: React.MouseEvent) => void;
  onPick: (code: Lang) => void;
}

function LanguageMenu({ align, lang, open, languageLabel, onToggle, onPick }: LanguageMenuProps) {
  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={languageLabel}
        onClick={onToggle}
        className={`${NAV_BTN} gap-1.5`}
      >
        <Globe className="w-4 h-4" aria-hidden="true" />
        <span>{lang.toUpperCase()}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      <div
        className={`absolute top-full pt-2 z-50 transition-all duration-150 ${
          open ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 translate-y-1 pointer-events-none'
        } ${align === 'right' ? 'right-0' : 'left-0'} w-44`}
      >
        <div className={PANEL_CLASS}>
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              lang={l.code}
              aria-current={lang === l.code ? 'true' : undefined}
              onClick={() => onPick(l.code)}
              className={`text-left px-3 py-2 rounded-sm hover:bg-light-surface-container-low transition-colors flex items-center justify-between gap-2 font-label text-[14px] ${
                lang === l.code ? 'text-light-secondary font-bold' : 'text-light-on-surface'
              }`}
            >
              <span>{l.label}</span>
              {lang === l.code && <Check className="w-4 h-4" aria-hidden="true" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}


export default function Header({
  variant = 'absolute',
  onContactClick,
}: {
  variant?: 'absolute' | 'transparent';
  onContactClick?: () => void;
} = {}) {
  const { t, lang, setLang } = useI18n();
  const r = routesFor(lang);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  const navOutdoor = localizeSystems(OUTDOOR_SYSTEMS, t);
  const navArch = localizeSystems(ARCHITECTURAL_SYSTEMS, t);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('click', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // The header is fixed: once the page scrolls under it, swap the see-through
  // hero treatment for a solid bar so the white nav stays legible.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleDropdown = (key: Exclude<DropdownKey, null>) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };


  const dropdownClass = (open: boolean) =>
    `absolute top-full pt-2 z-50 transition-all duration-150 ${
      open
        ? 'visible opacity-100 translate-y-0'
        : 'invisible opacity-0 translate-y-1 pointer-events-none'
    }`;

  return (
    <header ref={headerRef} className="fixed top-0 left-0 right-0 z-40">
      {/*
        Background lives on its own layer: a backdrop-filter on <header> itself
        would become the containing block for the fixed mobile-menu overlay
        rendered inside it and clip that overlay to the header bar.
      */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? 'bg-light-primary/95 backdrop-blur-md border-white/10 shadow-[0_4px_20px_rgba(4,9,17,0.28)]'
            : variant === 'transparent'
              ? 'bg-transparent border-white/15'
              : 'bg-gradient-to-b from-light-primary/70 to-light-primary/15 backdrop-blur-[2px] border-white/15'
        }`}
      />
      <div className="relative max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand */}
        <a
          href={r.home}
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <img src="/amanos-logo-white.png" alt="Amanos System GmbH" style={{ height: 60 }} />
        </a>

        {/* Zone 2: Navigation */}
        <nav aria-label={t.nav.mainAria} className="hidden lg:flex items-center gap-6">
          {/* Outdoor systems */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('outdoor')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'outdoor'}
              aria-haspopup="true"
              onClick={() => toggleDropdown('outdoor')}
              className={NAV_BTN}
            >
              <span>{t.nav.outdoor}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  openDropdown === 'outdoor' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <div className={`${dropdownClass(openDropdown === 'outdoor')} left-0 w-72`}>
              <div className={PANEL_CLASS}>
                {navOutdoor.map((sys) => (
                  <Link
                    key={sys.id}
                    href={r.system(sys.id)}
                    onClick={() => setOpenDropdown(null)}
                    className="text-left px-3 py-2.5 rounded-sm hover:bg-light-surface-container-low transition-colors flex flex-col gap-0.5 group/item"
                  >
                    <span className="font-label text-[14px] font-bold text-light-on-surface group-hover/item:text-light-secondary">
                      {sys.title}
                    </span>
                    <span className="font-body text-[13px] leading-[18px] text-light-on-surface-variant line-clamp-2">
                      {sys.navSub}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Architectural systems */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('architectural')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'architectural'}
              aria-haspopup="true"
              onClick={() => toggleDropdown('architectural')}
              className={NAV_BTN}
            >
              <span>{t.nav.architectural}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  openDropdown === 'architectural' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <div className={`${dropdownClass(openDropdown === 'architectural')} left-0 w-72`}>
              <div className={PANEL_CLASS}>
                {navArch.map((sys) => (
                  <Link
                    key={sys.id}
                    href={r.system(sys.id)}
                    onClick={() => setOpenDropdown(null)}
                    className="text-left px-3 py-2.5 rounded-sm hover:bg-light-surface-container-low transition-colors flex flex-col gap-0.5 group/item"
                  >
                    <span className="font-label text-[14px] font-bold text-light-on-surface group-hover/item:text-light-secondary">
                      {sys.title}
                    </span>
                    <span className="font-body text-[13px] leading-[18px] text-light-on-surface-variant line-clamp-2">
                      {sys.navSub}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* References */}
          <Link href={r.references} className={`${NAV_LINK} hover:underline underline-offset-4`}>
            {t.nav.references}
          </Link>

          {/* Company */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('company')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'company'}
              aria-haspopup="true"
              onClick={() => toggleDropdown('company')}
              className={NAV_BTN}
            >
              <span>{t.nav.company}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  openDropdown === 'company' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <div className={`${dropdownClass(openDropdown === 'company')} right-0 w-64`}>
              <div className={PANEL_CLASS}>
                {[
                  {
                    href: r.about,
                    item: { title: t.nav.about, desc: t.nav.aboutDesc },
                  },
                  { href: r.sectors, item: t.nav.companyItems.sectors },
                ].map(({ href, item }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpenDropdown(null)}
                    className="px-3 py-2.5 rounded-sm hover:bg-light-surface-container-low transition-colors flex flex-col gap-0.5 group/item"
                  >
                    <span className="font-label text-[14px] font-bold text-light-on-surface group-hover/item:text-light-secondary">
                      {item.title}
                    </span>
                    <span className="font-body text-[13px] leading-[18px] text-light-on-surface-variant line-clamp-2">
                      {item.desc}
                    </span>
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setOpenDropdown(null);
                    openQuoteModal();
                  }}
                  className="text-left px-3 py-2.5 rounded-sm hover:bg-light-surface-container-low transition-colors flex flex-col gap-0.5 group/item cursor-pointer"
                >
                  <span className="font-label text-[14px] font-bold text-light-on-surface group-hover/item:text-light-secondary">
                    {t.nav.companyItems.consultation.title}
                  </span>
                  <span className="font-body text-[13px] leading-[18px] text-light-on-surface-variant line-clamp-2">
                    {t.nav.companyItems.consultation.desc}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Zone 3: Language + Primary action + Mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <LanguageMenu
              align="right"
              lang={lang}
              open={openDropdown === 'language'}
              languageLabel={t.nav.language}
              onToggle={(e) => {
                e.stopPropagation();
                toggleDropdown('language');
              }}
              onPick={(code) => {
                setLang(code);
                setOpenDropdown(null);
              }}
            />
          </div>

          <Link
            href={r.contact}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-sm bg-light-secondary text-light-on-secondary font-label text-[14px] font-bold transition-colors duration-150 hover:bg-light-secondary-container whitespace-nowrap shrink-0"
          >
            {t.nav.contact}
          </Link>

          <button
            type="button"
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm text-white hover:bg-white/10 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile full-screen menu overlay — same structure on every page */}
      {mobileMenuOpen && (
        <div className={OVERLAY_PANEL}>
          <div className="max-w-7xl mx-auto w-full px-6 h-20 flex items-center justify-between gap-8 border-b border-white/15">
            <img src="/amanos-logo-white.png" alt="Amanos System GmbH" style={{ height: 56 }} />
            <button
              type="button"
              aria-label={t.nav.closeMenu}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-sm text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
          <nav
            aria-label={t.nav.mobileAria}
            className="flex-1 overflow-y-auto max-w-7xl mx-auto w-full px-6 py-8 flex flex-col gap-8"
          >
            <div className="flex flex-col gap-3">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                {t.nav.outdoor}
              </span>
              {navOutdoor.map((sys) => (
                <Link
                  key={sys.id}
                  href={r.system(sys.id)}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-baseline justify-between gap-4 py-2 border-b border-white/10"
                >
                  <span className="font-headline text-[18px] font-bold text-white">{sys.title}</span>
                  <span className="font-body text-[12px] text-light-on-primary-container text-right">
                    {sys.group}
                  </span>
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                {t.nav.architectural}
              </span>
              {navArch.map((sys) => (
                <Link
                  key={sys.id}
                  href={r.system(sys.id)}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-baseline justify-between gap-4 py-2 border-b border-white/10"
                >
                  <span className="font-headline text-[18px] font-bold text-white">{sys.title}</span>
                  <span className="font-body text-[12px] text-light-on-primary-container text-right">
                    {sys.group}
                  </span>
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-secondary">
                {t.nav.company}
              </span>
              <Link
                href="/referanslar"
                onClick={() => setMobileMenuOpen(false)}
                className="font-label text-[14px] font-bold uppercase tracking-wider text-white py-2 border-b border-white/10"
              >
                {t.nav.references}
              </Link>
              <Link
                href={r.about}
                onClick={() => setMobileMenuOpen(false)}
                className="font-label text-[14px] font-bold uppercase tracking-wider text-white py-2 border-b border-white/10"
              >
                {t.nav.about}
              </Link>
              <Link
                href={r.contact}
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center px-5 py-3 rounded-sm bg-light-secondary text-white font-label text-[14px] font-bold hover:bg-light-secondary-container transition-colors mt-2"
              >
                {t.nav.contact}
              </Link>
            </div>
            <div className="pt-3 border-t border-white/10 pb-6">
              <span className="block font-label text-[11px] font-bold uppercase tracking-[0.75px] text-light-on-primary-container mb-2">
                {t.nav.language}
              </span>
              <div className="flex gap-2">
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    lang={l.code}
                    onClick={() => setLang(l.code)}
                    aria-current={lang === l.code ? 'true' : undefined}
                    className={`px-3 py-1.5 rounded-sm font-label text-[13px] font-bold transition-colors ${
                      lang === l.code
                        ? 'bg-light-secondary text-white'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
