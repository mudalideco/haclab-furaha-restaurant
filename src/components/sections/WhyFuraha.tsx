'use client';

import { motion } from 'framer-motion';
import { MapPin, Star, Utensils } from 'lucide-react';

const reasons = [
  {
    icon: Utensils,
    title: 'Authentic Swahili Heritage',
    description: 'Our recipes come straight from the Swahili coast — Zanzibar, Mombasa, Lamu. We use hand-ground spice blends, traditional cooking methods, and ingredients sourced for authenticity. This isn\'t fusion. This is the real thing.',
    color: '#C45B3E',
  },
  {
    icon: Star,
    title: 'Five-Star, Laid-Back Vibe',
    description: 'Premium quality without the pretension. Our dining space is designed to make you feel elevated and comfortable at the same time. It\'s fine dining that doesn\'t take itself too seriously.',
    color: '#1A5C5E',
  },
  {
    icon: MapPin,
    title: 'Heart of Makerere Hill',
    description: 'Conveniently located on Kagugube Road, opposite Makerere University Hospital. Easy to find, easy to park, and always worth the visit. Your neighborhood fine dining destination.',
    color: '#D4A03C',
  },
];

export default function WhyFuraha() {
  return (
    <section id="why-furaha" className="section-padding bg-[#FFF3E8] swahili-pattern">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-[#2D1B0E] mb-4">
            Why Furaha?
          </h2>
          <div className="w-20 h-1 bg-[#C45B3E] mx-auto mb-4" />
          <p className="text-lg text-[#2D1B0E]/70 max-w-2xl mx-auto">
            Three reasons why Kampala keeps coming back
          </p>
        </motion.div>

        <div className="space-y-12">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 items-center`}
            >
              <div className="flex-1">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ backgroundColor: `${reason.color}15` }}>
                  <reason.icon size={32} style={{ color: reason.color }} />
                </div>
                <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-[#2D1B0E] mb-4">
                  {reason.title}
                </h3>
                <p className="text-lg text-[#2D1B0E]/70 leading-relaxed">{reason.description}</p>
              </div>
              <div className="flex-1">
                <div className="rounded-2xl overflow-hidden shadow-lg h-64 w-full" style={{ backgroundColor: `${reason.color}20` }}>
                  <img
                    src={
                      index === 0
                        ? 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop'
                        : index === 1
                        ? 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&auto=format&fit=crop'
                        : 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop'
                    }
                    alt={reason.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
