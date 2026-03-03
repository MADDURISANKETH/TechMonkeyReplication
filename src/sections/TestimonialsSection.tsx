import { motion } from 'framer-motion';
import TestimonialCard from '../components/TestimonialCard';

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote:
        "Tech Monkeys transformed our online presence completely. Their team delivered a stunning website redesign that increased our bookings by 40%.",
      name: 'Ahmed Al-Rashid',
      role: 'Owner, Pacific Pearl Hotels',
      avatar: '/images/avatar-1.jpg',
      rating: 5,
    },
    {
      quote:
        "Outstanding work on our real estate platform! The website is fast, modern, and user-friendly.",
      name: 'Fatima Zahra',
      role: 'Director, Sartawi Properties',
      avatar: '/images/avatar-2.jpg',
      rating: 5,
    },
    {
      quote:
        "Working with Tech Monkeys was a game-changer for our maintenance business. They created an intuitive platform that streamlined our operations significantly.",
      name: 'Omar Hassan',
      role: 'Founder, Fixnex Maintenance',
      avatar: '/images/avatar-3.jpg',
      rating: 5,
    },
  ];

  // Duplicate testimonials for infinite scroll effect
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      className="relative w-full py-20 sm:py-28 lg:py-32 bg-black overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 mb-12">
        {/* Section Title */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Don't just take our word for it
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto">
            See what our clients have to say about their experience working with Tech Monkeys.
          </p>
        </motion.div>
      </div>

      {/* Testimonials Carousel */}
      <div className="relative">
        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        {/* Scrolling Container */}
        <motion.div
          className="flex gap-6 py-4"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            x: {
              duration: 40,
              repeat: Infinity,
              ease: 'linear',
            },
          }}
        >
          {duplicatedTestimonials.map((testimonial, index) => (
            <TestimonialCard key={`${testimonial.name}-${index}`} {...testimonial} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
