import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  activeSection: string;
}

const Navigation = ({ activeSection }: NavigationProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsVisible(scrollY > window.innerHeight * 0.5);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navItems = [
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Projects' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'footer', label: 'Connect' },
  ];

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false); // Close mobile menu if open
    const element = document.getElementById(sectionId);
    if (element) {
      // Small delay on mobile to let the menu close animation start
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth' });
      }, isMobileMenuOpen ? 150 : 0);
    }
  };

  return (
    <>
      {/* Desktop Navigation (Floating right side) */}
      <motion.nav
        aria-label="Desktop navigation"
        className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-end gap-4"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 20 }}
        transition={{ duration: 0.3 }}
      >
        {navItems.map((item) => (
          <motion.button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            aria-current={activeSection === item.id ? 'page' : undefined}
            className={`relative text-sm font-medium transition-colors duration-200 ${activeSection === item.id
                ? 'text-white'
                : 'text-zinc-500 hover:text-zinc-300'
              }`}
            whileHover={{ x: -4 }}
            whileTap={{ scale: 0.95 }}
          >
            {item.label}
            {activeSection === item.id && (
              <motion.div
                className="absolute -right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-blue-500 rounded-full"
                layoutId="navIndicator"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </motion.nav>

      {/* Mobile Navigation Toggle (Top right) */}
      <motion.button
        aria-label="Toggle mobile menu"
        className={`fixed top-6 right-6 z-[60] p-3 rounded-full lg:hidden backdrop-blur-md transition-colors ${isMobileMenuOpen ? 'bg-zinc-900 border border-zinc-800' : 'bg-black/50 border border-white/10'
          }`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: isVisible || isMobileMenuOpen ? 1 : 0, y: isVisible || isMobileMenuOpen ? 0 : -20 }}
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        whileTap={{ scale: 0.95 }}
      >
        {isMobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
      </motion.button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex flex-col items-center justify-center lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex flex-col items-center gap-8">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-2xl sm:text-3xl font-medium tracking-wide ${activeSection === item.id ? 'text-white' : 'text-zinc-400'
                    }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div
                      className="h-1 w-1/2 bg-blue-500 mx-auto mt-2 rounded-full"
                      layoutId="mobileNavIndicator"
                    />
                  )}
                </motion.button>
              ))}
            </nav>

            {/* Tiny brand text at bottom */}
            <motion.div
              className="absolute bottom-10 text-zinc-600 text-sm font-medium tracking-widest uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              techmonkeys
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
