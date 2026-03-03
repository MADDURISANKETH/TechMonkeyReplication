import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import ConnectModal from './components/ConnectModal';
import HeroSection from './sections/HeroSection';
import ServicesSection from './sections/ServicesSection';
import PortfolioSection from './sections/PortfolioSection';
import TestimonialsSection from './sections/TestimonialsSection';
import Footer from './sections/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'services', 'portfolio', 'testimonials', 'footer'];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <main className="relative min-h-screen bg-black text-white overflow-x-hidden">
      {/* Fixed Navigation */}
      <Navigation activeSection={activeSection} />

      {/* Connect Modal */}
      <ConnectModal isOpen={isModalOpen} onClose={closeModal} />

      {/* Page Sections */}
      <HeroSection onConnectClick={openModal} />
      <ServicesSection />
      <PortfolioSection />
      <TestimonialsSection />
      <Footer onConnectClick={openModal} />
    </main>
  );
}

export default App;
