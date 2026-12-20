import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroInteractiveLab } from './components/HeroInteractiveLab';
import { InstitutionalIdentitySection } from './components/InstitutionalIdentitySection';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { PricingTableSection } from './components/PricingTableSection';
import { Footer } from './components/Footer';
import { AboutFounderModal } from './components/AboutFounderModal';

export default function App() {
  const [founderModalOpen, setFounderModalOpen] = useState(false);

  const scrollToPricing = () => {
    const el = document.getElementById('precos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A026E]">
      <Navbar onStartProject={scrollToPricing} />
      <main className="flex-1">
        <HeroInteractiveLab onOpenAboutFounder={() => setFounderModalOpen(true)} />
        <InstitutionalIdentitySection />
        <CapabilitiesBento />
        <PricingTableSection />
      </main>
      <Footer />
      <AboutFounderModal
        isOpen={founderModalOpen}
        onClose={() => setFounderModalOpen(false)}
      />
    </div>
  );
}
