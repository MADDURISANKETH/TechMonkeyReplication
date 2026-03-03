import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
}

const TestimonialCard = ({ quote, name, role, avatar, rating }: TestimonialCardProps) => {
  return (
    <motion.div
      className="flex-shrink-0 w-[350px] sm:w-[400px] bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 sm:p-8 relative"
      whileHover={{ borderColor: 'rgba(63, 63, 70, 1)' }}
      transition={{ duration: 0.3 }}
    >
      {/* Quote Icon */}
      <div className="absolute top-4 right-4">
        <Quote className="w-8 h-8 text-zinc-700" />
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? 'text-yellow-500 fill-yellow-500' : 'text-zinc-600'
            }`}
          />
        ))}
      </div>

      {/* Quote Text */}
      <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6">
        "{quote}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <img
          src={avatar}
          alt={name}
          className="w-12 h-12 rounded-full object-cover border-2 border-zinc-700"
        />
        <div>
          <h4 className="text-white font-medium text-sm sm:text-base">{name}</h4>
          <p className="text-zinc-500 text-xs sm:text-sm">{role}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
