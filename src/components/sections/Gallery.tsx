'use client';

import { motion } from 'framer-motion';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop',
    alt: 'Authentic Swahili biryani at Furaha Restaurant',
  },
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop',
    alt: 'Furaha Restaurant warm interior dining space',
  },
  {
    src: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&auto=format&fit=crop',
    alt: 'Coconut fish curry - Swahili coastal cuisine',
  },
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&auto=format&fit=crop',
    alt: 'Fine dining experience at Furaha',
  },
  {
    src: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=600&auto=format&fit=crop',
    alt: 'Furaha catering service for events',
  },
  {
    src: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop',
    alt: 'Spiced lamb pilau - Furaha signature dish',
  },
  {
    src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&auto=format&fit=crop',
    alt: 'Furaha Restaurant lounge and bar area',
  },
  {
    src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop',
    alt: 'Zanzibar pizza - Swahili street food classic',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding bg-[#FFF3E8] swahili-pattern">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-[#2D1B0E] mb-4">
            The Furaha Gallery
          </h2>
          <div className="w-20 h-1 bg-[#C45B3E] mx-auto mb-4" />
          <p className="text-lg text-[#2D1B0E]/70 max-w-2xl mx-auto">
            A visual taste of our Swahili cuisine, warm atmosphere, and the moments that make Furaha special
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`relative rounded-xl overflow-hidden shadow-md hover-lift ${
                index % 3 === 0 ? 'md:row-span-2' : ''
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
