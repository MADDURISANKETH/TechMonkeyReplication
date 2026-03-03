import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

interface FooterProps {
  onConnectClick: () => void;
}

const Footer = ({ onConnectClick }: FooterProps) => {
  const quickLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#footer' },
  ];

  const contactInfo = [
    {
      icon: <Phone className="w-4 h-4" />,
      text: '+971 50 390 0886',
      href: 'tel:+971503900886',
    },
    {
      icon: <Mail className="w-4 h-4" />,
      text: 'support@techmonkey.space',
      href: 'mailto:support@techmonkey.space',
    },
    {
      icon: <MapPin className="w-4 h-4" />,
      text: 'VUNE0650, Compass Building - Al Hulaia, Al Hulaia Industrial Zone-FZ, Ras Al Khaimah, UAE',
      href: 'https://www.google.com/maps/search/VUNE0650+Compass+Building+Al+Hulaia+Ras+Al+Khaimah+UAE',
    },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="footer" className="relative w-full bg-zinc-950 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">techmonkeys</h3>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Transforming businesses with cutting-edge technology solutions.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-zinc-500 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              {contactInfo.map((item) => (
                <li key={item.text}>
                  <a
                    href={item.href}
                    className="flex items-start gap-2 text-zinc-500 hover:text-white text-sm transition-colors"
                  >
                    <span className="mt-0.5 flex-shrink-0">{item.icon}</span>
                    <span className="leading-relaxed">{item.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-4">
              Connect
            </h4>
            <motion.button
              onClick={onConnectClick}
              className="inline-flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full text-sm font-medium mb-4 hover:bg-white/90 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Get In Touch
              <ArrowRight className="w-4 h-4" />
            </motion.button>

            {/* QR Code — links to the live site */}
            <a
              href="https://techmonkeyreplication.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Scan QR code to visit our website"
              className="block w-24 h-24 rounded-lg overflow-hidden bg-white p-1.5 hover:opacity-90 transition-opacity"
            >
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://techmonkeyreplication.vercel.app/&color=000000&bgcolor=ffffff&margin=0"
                alt="QR code linking to techmonkeyreplication.vercel.app"
                className="w-full h-full"
              />
            </a>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-zinc-800 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-zinc-500 text-sm text-center sm:text-left">
              © 2025 <span className="text-white font-medium">TechMonkeys</span>. All rights reserved.
            </p>

            {/* Legal Links */}
            <div className="flex items-center gap-4 sm:gap-6">
              <a
                href="#"
                className="text-zinc-500 hover:text-white text-sm transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-zinc-500 hover:text-white text-sm transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-zinc-500 hover:text-white text-sm transition-colors"
              >
                Disclaimer
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
