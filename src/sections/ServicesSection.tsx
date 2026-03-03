import { motion } from 'framer-motion';

const ServicesSection = () => {
  const services = [
    {
      title: 'Web Development and Design',
      iconUrl: 'https://www.techmonkey.space/web-development.svg',
      points: [
        'Responsive & Progressive Websites – Seamless across devices and platforms.',
        'UX Systems that Learn from You – Interfaces that adapt intelligently.',
        'Connected Platforms & APIs – Integrations that make your web ecosystem smarter.',
        'Branding & Launch Strategies – From concept to deployment, every detail counts.'
      ]
    },
    {
      title: 'Mobile App Development',
      iconUrl: 'https://www.techmonkey.space/mobile-app-development.svg',
      points: [
        'The future lives in your hand. We build apps that feel crafted, not coded.',
        'Mobile Apps (iOS, Android)',
        'UX Systems that Learn from You',
        'Connected Devices & IoT',
        'App Branding & Launch Ecosystems'
      ]
    },
    {
      title: 'Branding',
      iconUrl: 'https://www.techmonkey.space/branding.svg',
      points: [
        'We craft identities that shape how the world remembers you.',
        'Brand Strategy & Naming Architecture',
        'Visual & Verbal Systems',
        'Cultural Positioning',
        'Rebranding for Scale & Legacy',
        '"Logos fade. Symbols live forever."'
      ]
    },
  ];

  return (
    <section id="services" className="relative w-full py-20 sm:py-28 lg:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 flex flex-col items-center">
        {/* Section Title */}
        <motion.div
          className="w-full mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl sm:text-6xl font-bold text-white mb-6 font-display tracking-tight text-center">
            Our Services
          </h2>
        </motion.div>

        {/* Main Services Grid */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto">
          {/* 3 Vertical Columns */}
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="bg-[#191919] border border-[#2b2b2b] rounded-[32px] p-8 sm:p-10 overflow-hidden relative group hover:bg-[#1f1f1f] transition-colors h-full"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="relative z-10 flex flex-col h-full">
                {/* Text Content */}
                <div className="flex-1 mb-40 lg:mb-48 relative z-20">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 font-display">
                    {service.title}
                  </h3>
                  <ul className="space-y-4">
                    {service.points.map((point, i) => (
                      <li key={i} className="flex items-start text-zinc-400 text-sm sm:text-base leading-relaxed">
                        <span className="mr-3 text-zinc-600 mt-1">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* SVG Icon Illustration (Absolute Bottom Right) */}
                <div className="absolute -bottom-4 -right-4 w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 opacity-60 group-hover:opacity-100 pointer-events-none transform group-hover:scale-105 transition-all duration-500 z-10">
                  <img
                    src={service.iconUrl}
                    alt={`${service.title} icon`}
                    className="w-full h-full object-contain drop-shadow-2xl"
                  />
                </div>
              </div>
            </motion.div>
          ))}

          {/* Horizontal CRM Card (Spans full width down bottom) */}
          <motion.div
            className="lg:col-span-3 bg-[#191919] border border-[#2b2b2b] rounded-[32px] p-8 sm:p-10 lg:p-12 overflow-hidden relative group hover:bg-[#1f1f1f] transition-colors"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 relative z-10 h-full">
              {/* Text Content */}
              <div className="flex-1 lg:max-w-2xl relative z-20 mb-48 lg:mb-0">
                <h3 className="text-3xl sm:text-4xl font-bold text-white mb-6 sm:mb-8 font-display">
                  CRM
                </h3>
                <ul className="space-y-4">
                  {[
                    'We build CRMs that feel intelligent, not just functional.',
                    'Smart Contact Management – Organize and track your customers effortlessly.',
                    'AI-Driven Insights – Systems that learn and suggest the next best actions.',
                    'Automated Workflows – Streamline tasks, follow-ups, and communications.',
                    'Analytics & Reporting – Clear, actionable insights to grow your business.'
                  ].map((point, i) => (
                    <li key={i} className="flex items-start text-zinc-400 text-sm sm:text-base md:text-lg leading-relaxed">
                      <span className="mr-3 text-zinc-600 mt-1">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* SVG Icon Illustration (Absolute Bottom Right on Mobile, Flex on Desktop) */}
              <div className="absolute -bottom-8 -right-8 w-64 h-64 lg:static lg:w-[28rem] lg:h-[28rem] flex-shrink-0 flex items-end justify-center lg:justify-end opacity-60 lg:opacity-90 group-hover:opacity-100 pointer-events-none transform group-hover:scale-105 transition-all duration-500 z-10">
                <img
                  src="https://www.techmonkey.space/CRM.svg"
                  alt="CRM icon"
                  className="w-full h-full lg:max-w-none object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
