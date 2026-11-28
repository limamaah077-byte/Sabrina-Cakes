import { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutAndDifferentials } from './components/AboutAndDifferentials';
import { ServicesCatalog } from './components/ServicesCatalog';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { ContactAndOrder } from './components/ContactAndOrder';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  const [selectedService, setSelectedService] = useState('Bolos Personalizados');

  const scrollToOrder = useCallback((serviceName?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F6] text-[#2A1E1B]">
      <Navbar onOrderClick={() => scrollToOrder()} />

      <main className="flex-1">
        <Hero onOrderClick={() => scrollToOrder()} />
        <AboutAndDifferentials />
        <ServicesCatalog onSelectServiceForOrder={(name) => scrollToOrder(name)} />
        <Gallery onSelectInspiration={(category) => scrollToOrder(category)} />
        <Testimonials />
        <ContactAndOrder preselectedService={selectedService} />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
