import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroInteractiveLab } from './components/HeroInteractiveLab';
import { InstitutionalIdentitySection } from './components/InstitutionalIdentitySection';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ProcessSection } from './components/ProcessSection';
import { ScopeEstimatorSection } from './components/ScopeEstimatorSection';
import { Footer } from './components/Footer';
import { AboutFounderModal } from './components/AboutFounderModal';

export default function App() {
  const [founderModalOpen, setFounderModalOpen] = useState(false);

  const scrollToEstimator = () => {
    const el = document.getElementById('orcamento');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A026E]">
      <Navbar onStartProject={scrollToEstimator} />
      <main className="flex-1">
        <HeroInteractiveLab onOpenAboutFounder={() => setFounderModalOpen(true)} />
        <InstitutionalIdentitySection />
        <CapabilitiesBento />
        <CaseStudiesSection />
        <ProcessSection />
        <ScopeEstimatorSection />
      </main>
      <Footer />
      <AboutFounderModal
        isOpen={founderModalOpen}
        onClose={() => setFounderModalOpen(false)}
      />
    </div>
  );
}
