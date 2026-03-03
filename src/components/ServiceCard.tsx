import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ServiceCardProps {
  title: string;
  items: string[];
  icon?: ReactNode;
  delay?: number;
}

const ServiceCard = ({ title, items, icon, delay = 0 }: ServiceCardProps) => {
  return (
    <motion.div
      className="relative bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 sm:p-8 h-full flex flex-col group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{
        borderColor: 'rgba(63, 63, 70, 1)',
        y: -4,
      }}
    >
      {/* Title */}
      <h3 className="text-xl sm:text-2xl font-semibold text-white mb-6">
        {title}
      </h3>

      {/* Items List */}
      <ul className="flex-1 space-y-3">
        {items.map((item, index) => (
          <li
            key={index}
            className="text-sm sm:text-base text-zinc-400 leading-relaxed flex items-start gap-2"
          >
            <span className="text-zinc-500 mt-1.5">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* Icon/Illustration */}
      {icon && (
        <div className="mt-6 flex justify-center">
          <motion.div
            className="text-zinc-600 group-hover:text-zinc-500 transition-colors"
            whileHover={{ scale: 1.05 }}
          >
            {icon}
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default ServiceCard;
