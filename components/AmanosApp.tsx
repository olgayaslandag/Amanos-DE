'use client';

import { useState, useMemo } from 'react';
import { OUTDOOR_SYSTEMS, ARCHITECTURAL_SYSTEMS, ProductSystem } from '@/lib/amanos-data';
import Header from './Header';
import HeroSlider from './HeroSlider';
import SectorStrip from './SectorStrip';
import OutdoorSection from './OutdoorSection';
import ArchitecturalSection from './ArchitecturalSection';
import QualitySection from './QualitySection';
import ReferencesSection from './ReferencesSection';
import ConsultationSection from './ConsultationSection';
import Footer from './Footer';
import SystemDetailModal from './SystemDetailModal';

export default function AmanosApp() {
  const [selectedSystem, setSelectedSystem] = useState<ProductSystem | null>(null);
  const [preselectedQuoteSystem, setPreselectedQuoteSystem] = useState<string>('TORNADO SERIE');
  const [showComplementary, setShowComplementary] = useState(false);

  const allSystems = useMemo(
    () => [...OUTDOOR_SYSTEMS, ...ARCHITECTURAL_SYSTEMS],
    []
  );

  const handleSelectSystemById = (systemId: string) => {
    const found = allSystems.find((s) => s.id === systemId);
    if (found) {
      setSelectedSystem(found);
    }
  };

  const handleRequestQuote = (systemOrCategory: string) => {
    setPreselectedQuoteSystem(systemOrCategory);
    const el = document.querySelector('#iletisim');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        onSelectSystem={handleSelectSystemById}
        onOpenComplementary={() => setShowComplementary(true)}
      />

      <main id="top" className="flex-1">
        <HeroSlider onSelectSystem={handleSelectSystemById} />

        <SectorStrip />

        <OutdoorSection
          onSelectSystem={(sys) => setSelectedSystem(sys)}
          onRequestQuote={handleRequestQuote}
        />

        <ArchitecturalSection
          onSelectSystem={(sys) => setSelectedSystem(sys)}
          onRequestQuote={handleRequestQuote}
          showComplementary={showComplementary}
          onToggleComplementary={() => setShowComplementary((prev) => !prev)}
        />

        <QualitySection />

        <ReferencesSection onRequestQuote={handleRequestQuote} />

        <ConsultationSection
          selectedSystem={preselectedQuoteSystem}
          onSystemChange={setPreselectedQuoteSystem}
        />
      </main>

      <Footer
        onSelectSystem={handleSelectSystemById}
        onOpenComplementary={() => setShowComplementary(true)}
      />

      <SystemDetailModal
        system={selectedSystem}
        onClose={() => setSelectedSystem(null)}
        onRequestQuote={handleRequestQuote}
      />
    </div>
  );
}
