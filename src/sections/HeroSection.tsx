import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  onConnectClick: () => void;
}

const HeroSection = ({ onConnectClick }: HeroSectionProps) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1] as const,
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Background Video */}
      <div className="absolute inset-0 bg-black overflow-hidden">
        <video
          src="https://www.techmonkey.space/hero-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      </div>

      {/* Top Left Logo - Absolute positioned responsive header */}
      <div className="absolute top-0 left-0 z-20 w-full p-4 sm:p-6 md:p-12 lg:p-16 mt-5">
        <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-white tracking-widest font-display">
          techmonkeys<span className="text-blue-500">.</span>
        </h1>
      </div>

      {/* Hero Content Center */}
      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main Headline */}
        <div className="max-w-3xl">
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-white/90 mb-2"
          >
            Your Personal
          </motion.p>
          <motion.h2
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-tight mb-8"
          >
            Digital Agency
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base text-white/70 max-w-xl leading-relaxed mb-12"
          >
            We are a UAE Based Design Agency. Whether you need web design, mobile apps, or tailor-made consulting, we swing into action with relentless creativity and razor-sharp strategy every single day.<br />
            Join us — let's turn digital dreams into business that actually pays off.
          </motion.p>

          {/* CTA Button */}
          <motion.div variants={itemVariants}>
            <motion.button
              onClick={onConnectClick}
              className="bg-white text-black px-8 py-3 rounded-full font-medium text-sm sm:text-base hover:bg-white/90 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Connect Now
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        <span className="text-xs text-white/50">Scroll for more</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
