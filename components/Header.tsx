'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronDown, Menu, X } from 'lucide-react';

interface HeaderProps {
  onSelectSystem: (systemId: string) => void;
  onOpenComplementary: () => void;
}

type DropdownKey = 'outdoor' | 'architectural' | 'company' | null;

export default function Header({ onSelectSystem, onOpenComplementary }: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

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

  const toggleDropdown = (key: Exclude<DropdownKey, null>) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const handleSystemClick = (systemId: string, sectionHref: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    const el = document.querySelector(sectionHref);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    onSelectSystem(systemId);
  };

  const handleAnchorClick = (href: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      ref={headerRef}
      className="absolute top-0 left-0 right-0 z-40 border-b border-white/15 bg-gradient-to-b from-light-primary/85 via-light-primary/55 to-light-primary/15 backdrop-blur-[2px]"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#top"
          aria-label="Amanos System Startseite"
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <Image
            src="/assets/aistudio/amanos-logo-white_77755241.png"
            alt="Amanos Aluminium Systems"
            width={625}
            height={185}
            priority
            className="h-10 sm:h-11 w-auto object-contain block"
          />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Hauptmenü" className="hidden lg:flex items-center gap-8">
          {/* Outdoor-Systeme Dropdown */}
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
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 uppercase tracking-wider font-label text-[14px] font-bold text-white hover:text-light-inverse-on-surface transition-colors duration-150 py-2 focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>Outdoor-Systeme</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  openDropdown === 'outdoor' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              className={`absolute left-0 top-full pt-2 w-72 z-50 transition-all duration-150 ${
                openDropdown === 'outdoor'
                  ? 'visible opacity-100 translate-y-0'
                  : 'invisible opacity-0 translate-y-1 pointer-events-none'
              }`}
            >
              <div className="bg-light-surface-container-lowest border border-light-outline-variant border-t-2 border-t-light-secondary rounded-md shadow-xl p-2 flex flex-col">
                <button
                  type="button"
                  onClick={() => handleSystemClick('tornado', '#outdoor')}
                  className="text-left px-3 py-2.5 rounded-sm hover:bg-light-surface-container-low transition-colors flex flex-col gap-0.5 group/item"
                >
                  <span className="font-label text-[14px] font-bold text-light-on-surface group-hover/item:text-light-secondary">
                    Tornado Bioklimatik Pergola
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    Um 90° drehbare Motor-Alulamellen
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSystemClick('amber', '#outdoor')}
                  className="text-left px-3 py-2.5 rounded-sm hover:bg-light-surface-container-low transition-colors flex flex-col gap-0.5 group/item"
                >
                  <span className="font-label text-[14px] font-bold text-light-on-surface group-hover/item:text-light-secondary">
                    Amber Veranda-Systeme
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    Glasdach-Veranda mit LED-Beleuchtung
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSystemClick('zircon', '#outdoor')}
                  className="text-left px-3 py-2.5 rounded-sm hover:bg-light-surface-container-low transition-colors flex flex-col gap-0.5 group/item"
                >
                  <span className="font-label text-[14px] font-bold text-light-on-surface group-hover/item:text-light-secondary">
                    Zircon Cube Veranda
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    Minimalistische Flachdach-Architektur
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSystemClick('lapis', '#outdoor')}
                  className="text-left px-3 py-2.5 rounded-sm hover:bg-light-surface-container-low transition-colors flex flex-col gap-0.5 group/item"
                >
                  <span className="font-label text-[14px] font-bold text-light-on-surface group-hover/item:text-light-secondary">
                    Lapis Schiebeglasdach
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    Elektrisch öffnendes Isolierglasdach
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSystemClick('solar-veranda', '#outdoor')}
                  className="text-left px-3 py-2.5 rounded-sm hover:bg-light-surface-container-low transition-colors flex flex-col gap-0.5 group/item"
                >
                  <span className="font-label text-[14px] font-bold text-light-on-surface group-hover/item:text-light-secondary">
                    Solar Veranda &amp; Carport
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    Integrierte Photovoltaik-Lösungen
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Architektursysteme Dropdown */}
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
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 uppercase tracking-wider font-label text-[14px] font-bold text-white hover:text-light-inverse-on-surface transition-colors duration-150 py-2 focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>Architektursysteme</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  openDropdown === 'architectural' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              className={`absolute left-0 top-full pt-2 w-72 z-50 transition-all duration-150 ${
                openDropdown === 'architectural'
                  ? 'visible opacity-100 translate-y-0'
                  : 'invisible opacity-0 translate-y-1 pointer-events-none'
              }`}
            >
              <div className="bg-light-surface-container-lowest border border-light-outline-variant border-t-2 border-t-light-secondary rounded-md shadow-xl p-2 flex flex-col">
                <button
                  type="button"
                  onClick={() => handleSystemClick('artos', '#mimari')}
                  className="text-left px-3 py-2.5 rounded-sm hover:bg-light-surface-container-low transition-colors flex flex-col gap-0.5 group/item"
                >
                  <span className="font-label text-[14px] font-bold text-light-on-surface group-hover/item:text-light-secondary">
                    Artos Schiebesysteme
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    Hebe-Schiebeanlagen bis 400 kg Flügelgewicht
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSystemClick('nepal', '#mimari')}
                  className="text-left px-3 py-2.5 rounded-sm hover:bg-light-surface-container-low transition-colors flex flex-col gap-0.5 group/item"
                >
                  <span className="font-label text-[14px] font-bold text-light-on-surface group-hover/item:text-light-secondary">
                    Nepal Faltanlagen
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    Vollständig öffnende Falt-Schiebetüren
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSystemClick('logan', '#mimari')}
                  className="text-left px-3 py-2.5 rounded-sm hover:bg-light-surface-container-low transition-colors flex flex-col gap-0.5 group/item"
                >
                  <span className="font-label text-[14px] font-bold text-light-on-surface group-hover/item:text-light-secondary">
                    Logan Vertikal-Schiebefenster
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    Motorisierter Windschutz per Knopfdruck
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSystemClick('hekla', '#mimari')}
                  className="text-left px-3 py-2.5 rounded-sm hover:bg-light-surface-container-low transition-colors flex flex-col gap-0.5 group/item"
                >
                  <span className="font-label text-[14px] font-bold text-light-on-surface group-hover/item:text-light-secondary">
                    Hekla Tür- &amp; Fenstersysteme
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    Hochwärmegedämmte Aluminiumprofile
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpenDropdown(null);
                    handleAnchorClick('#mimari');
                    onOpenComplementary();
                  }}
                  className="text-left px-3 py-2.5 rounded-sm hover:bg-light-surface-container-low transition-colors flex flex-col gap-0.5 group/item"
                >
                  <span className="font-label text-[14px] font-bold text-light-on-surface group-hover/item:text-light-secondary">
                    Ural, Bromo, Ida &amp; Toros
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    Ergänzende Architekturserien
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Referenzen */}
          <a
            href="#referanslar"
            onClick={(e) => {
              e.preventDefault();
              handleAnchorClick('#referanslar');
            }}
            className="whitespace-nowrap shrink-0 uppercase tracking-wider font-label text-[14px] font-bold text-white hover:text-light-inverse-on-surface transition-colors duration-150 py-2 hover:underline underline-offset-4"
          >
            Referenzen
          </a>

          {/* Unternehmen Dropdown */}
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
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 uppercase tracking-wider font-label text-[14px] font-bold text-white hover:text-light-inverse-on-surface transition-colors duration-150 py-2 focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>Unternehmen</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  openDropdown === 'company' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              className={`absolute right-0 top-full pt-2 w-64 z-50 transition-all duration-150 ${
                openDropdown === 'company'
                  ? 'visible opacity-100 translate-y-0'
                  : 'invisible opacity-0 translate-y-1 pointer-events-none'
              }`}
            >
              <div className="bg-light-surface-container-lowest border border-light-outline-variant border-t-2 border-t-light-secondary rounded-md shadow-xl p-2 flex flex-col">
                <a
                  href="#avantajlar"
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchorClick('#avantajlar');
                  }}
                  className="px-3 py-2.5 rounded-sm hover:bg-light-surface-container-low transition-colors flex flex-col gap-0.5 group/item"
                >
                  <span className="font-label text-[14px] font-bold text-light-on-surface group-hover/item:text-light-secondary">
                    Amanos System Qualität
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    Schlüsselfertig vom Aufmaß bis zur Montage
                  </span>
                </a>
                <a
                  href="#sektorler"
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchorClick('#sektorler');
                  }}
                  className="px-3 py-2.5 rounded-sm hover:bg-light-surface-container-low transition-colors flex flex-col gap-0.5 group/item"
                >
                  <span className="font-label text-[14px] font-bold text-light-on-surface group-hover/item:text-light-secondary">
                    Einsatzbereiche
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    Villen, Gastronomie, Hotels &amp; Objektbau
                  </span>
                </a>
                <a
                  href="#kontakt"
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchorClick('#kontakt');
                  }}
                  className="px-3 py-2.5 rounded-sm hover:bg-light-surface-container-low transition-colors flex flex-col gap-0.5 group/item"
                >
                  <span className="font-label text-[14px] font-bold text-light-on-surface group-hover/item:text-light-secondary">
                    Showroom &amp; Fachberatung
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    Persönliche Beratung und Aufmaßtermin
                  </span>
                </a>
              </div>
            </div>
          </div>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#kontakt"
            onClick={(e) => {
              e.preventDefault();
              handleAnchorClick('#kontakt');
            }}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-sm bg-light-secondary text-light-on-secondary font-label text-[14px] font-bold transition-colors duration-150 hover:bg-light-secondary-container whitespace-nowrap shrink-0"
          >
            Kontakt
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm text-white hover:bg-white/10 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-light-primary border-t border-white/15 px-6 py-5 shadow-2xl">
          <nav aria-label="Mobiles Menü" className="flex flex-col gap-4">
            <a
              href="#outdoor"
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick('#outdoor');
              }}
              className="font-label text-[14px] font-bold uppercase tracking-wider text-white py-2 border-b border-white/10"
            >
              Outdoor-Systeme
            </a>
            <a
              href="#mimari"
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick('#mimari');
              }}
              className="font-label text-[14px] font-bold uppercase tracking-wider text-white py-2 border-b border-white/10"
            >
              Architektursysteme
            </a>
            <a
              href="#referanslar"
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick('#referanslar');
              }}
              className="font-label text-[14px] font-bold uppercase tracking-wider text-white py-2 border-b border-white/10"
            >
              Referenzen
            </a>
            <a
              href="#avantajlar"
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick('#avantajlar');
              }}
              className="font-label text-[14px] font-bold uppercase tracking-wider text-white py-2 border-b border-white/10"
            >
              Unternehmen &amp; Qualität
            </a>
            <a
              href="#kontakt"
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick('#kontakt');
              }}
              className="font-label text-[14px] font-bold uppercase tracking-wider text-light-secondary py-2"
            >
              Beratung &amp; Angebot anfordern
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
