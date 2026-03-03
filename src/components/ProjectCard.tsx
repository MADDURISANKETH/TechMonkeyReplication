import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

type MediaType = 'image' | 'video' | 'iframe' | 'scrolling-image';

interface ProjectCardProps {
  category: string;
  title: string;
  description: string;
  image?: string;
  video?: string;
  iframeSrc?: string;
  mediaType?: MediaType;
  link?: string;
  cta: string;
  delay?: number;
}

const ProjectCard = ({
  category,
  title,
  description,
  image,
  video,
  iframeSrc,
  mediaType = 'image',
  link,
  cta,
  delay = 0,
}: ProjectCardProps) => {
  const isComingSoon = cta.includes('Coming Soon');

  const renderMedia = () => {
    if (mediaType === 'video' && video) {
      return (
        <video
          src={video}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          aria-label={title}
        />
      );
    }

    if (mediaType === 'iframe' && iframeSrc) {
      return (
        // Container must fill the parent and hide the overflow
        <div className="absolute inset-0 w-full h-full overflow-hidden bg-black">
          <iframe
            src={iframeSrc}
            title={title}
            className="absolute top-0 left-0 border-0"
            style={{
              width: '200%',
              height: '200%',
              transform: 'scale(0.5)',
              transformOrigin: 'top left',
            }}
            loading="lazy"
          />
        </div>
      );
    }

    if (mediaType === 'scrolling-image' && image) {
      return (
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover object-top animate-scroll-image"
        />
      );
    }

    // Default: static image
    return (
      <motion.img
        src={image}
        alt={title}
        className="w-full h-full object-cover"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4 }}
      />
    );
  };

  return (
    <motion.div
      className="relative bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* Always text left, media right — matching original techmonkeys.space */}
      <div className="flex flex-col lg:flex-row">
        {/* Content */}
        <div className="flex-1 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          {/* Category Tag */}
          <span className="inline-block self-start px-3 py-1 bg-zinc-800 text-zinc-400 text-xs font-medium rounded-full mb-4">
            {category}
          </span>

          {/* Title */}
          <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
            {title}
          </h3>

          {/* Description */}
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6">
            {description}
          </p>

          {/* CTA */}
          {isComingSoon ? (
            <span className="inline-flex items-center gap-2 text-zinc-500 text-sm font-medium">
              {cta}
            </span>
          ) : (
            <motion.a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-medium w-fit hover:bg-blue-700 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {cta}
              <ExternalLink className="w-4 h-4" />
            </motion.a>
          )}
        </div>

        {/* Media Panel */}
        <div className="flex-1 relative overflow-hidden group bg-black">
          <div className="relative w-full h-full aspect-[16/10] lg:aspect-auto lg:absolute lg:inset-0">
            {renderMedia()}

            {/* Overlay on hover (only for image/video) */}
            {mediaType !== 'iframe' && (
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            )}
          </div>

          {/* External link icon on media panel */}
          {!isComingSoon && link && mediaType !== 'iframe' && (
            <motion.a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title}`}
              className="absolute top-4 right-4 w-10 h-10 bg-black/60 backdrop-blur-sm rounded-lg flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ExternalLink className="w-5 h-5" />
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
