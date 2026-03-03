import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import StatsCounter from '../components/StatsCounter';

const PortfolioSection = () => {
  const projects = [
    {
      category: 'Real Estate',
      title: 'Website Redesign for Sartawi Properties',
      description:
        'Unlock growth, efficiency, and innovation with future-ready technology solutions tailored to your unique needs.',
      mediaType: 'iframe' as const,
      iframeSrc: 'https://www.sartawiproperties.com',
      link: 'https://sartawiproperties.com',
      cta: 'View Project',
    },
    {
      category: 'Hospitality',
      title: 'Website Redesign for Pacific Pearl Hotels',
      description:
        'Unlock growth, efficiency, and innovation with future-ready technology solutions tailored to your unique needs.',
      mediaType: 'scrolling-image' as const,
      image: 'https://www.techmonkey.space/pacific-pearl-hotels.png',
      link: 'https://pacificpearlhotels.com',
      cta: 'View Project',
    },
    {
      category: 'Maintenance',
      title: 'Website Redesign for Fixnex Maintenance',
      description:
        'Unlock growth, efficiency, and innovation with future-ready technology solutions tailored to your unique needs.',
      mediaType: 'iframe' as const,
      iframeSrc: 'https://fixnex.vercel.app',
      link: 'https://fixnex.vercel.app',
      cta: 'View Project',
    },
    {
      category: 'Logistics',
      title: 'Sharevan App Experience Design',
      description:
        'We crafted Sharevan App with a clean, intuitive, and bold interface that reflects their modern logistics ethos. The experience focuses on seamless navigation that supports fast, reliable pickup and delivery services.',
      mediaType: 'video' as const,
      video: 'https://www.techmonkey.space/video/sharevan-video.mp4',
      cta: 'Case Study Coming Soon',
    },
    {
      category: 'CRM Platform',
      title: 'TechMonkey CRM Experience',
      description:
        'We designed TechMonkey CRM to give sales teams a sleek cockpit for managing relationships, automations, and analytics. Bold typography, contrasting panels, and micro-interactions keep the experience fast and delightful across desktop and tablet.',
      mediaType: 'video' as const,
      video: 'https://www.techmonkey.space/video/crm-video.mp4',
      cta: 'Case Study Coming Soon',
    },
  ];



  const stats = [
    { value: 45, label: 'Total Clients', suffix: '+' },
    { value: 78, label: 'Total Projects', suffix: '+' },
    { value: 4, label: 'Countries', suffix: '+' },
  ];

  return (
    <section
      id="portfolio"
      className="relative w-full py-20 sm:py-28 lg:py-32 bg-black"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
        {/* Section Title */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Our Portfolio
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Explore some of our recent projects and see how we've helped businesses achieve their digital goals.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <p className="text-zinc-500 text-sm font-medium uppercase tracking-widest">
            Global Presence, Local Excellence
          </p>
        </motion.div>
        <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto mb-16">
          {stats.map((stat) => (
            <StatsCounter
              key={stat.label}
              value={stat.value}
              label={stat.label}
              suffix={stat.suffix}
            />
          ))}
        </div>

        {/* Projects */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              {...project}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
