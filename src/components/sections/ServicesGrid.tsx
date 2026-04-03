'use client';

import { motion } from 'framer-motion';
import { Utensils, Star, Truck, PartyPopper, Briefcase, Martini } from 'lucide-react';

const services = [
  {
    icon: Utensils,
    title: 'Swahili Cuisine',
    description: 'Authentic coastal recipes passed down through generations, prepared with hand-ground spice blends.',
  },
  {
    icon: Star,
    title: 'Fine Dining',
    description: 'Five-star experience with laid-back vibes — premium quality without the pretension.',
  },
  {
    icon: Truck,
    title: 'Outside Catering',
    description: 'Full-service catering for weddings, corporate events, graduations, and celebrations.',
  },
  {
    icon: PartyPopper,
    title: 'Event Hosting',
    description: 'Private dining spaces for your special occasions with personalized service.',
  },
  {
    icon: Briefcase,
    title: 'Staff Meal Services',
    description: 'Corporate partnerships delivering quality meals to offices and organizations.',
  },
  {
    icon: Martini,
    title: 'Lounge & Bar',
    description: 'Relax and unwind with crafted drinks and light bites in our comfortable lounge.',
  },
];

export default function ServicesGrid() {
  return (
    <section id="what-we-offer" className="section-padding bg-[#FFF3E8] swahili-pattern">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-[#2D1B0E] mb-4">
            What We Offer
          </h2>
          <div className="w-20 h-1 bg-[#C45B3E] mx-auto mb-4" />
          <p className="text-lg text-[#2D1B0E]/70 max-w-2xl mx-auto">
            Six ways to experience Furaha
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-md hover-lift"
            >
              <div className="w-14 h-14 bg-[#FFF3E8] rounded-xl flex items-center justify-center mb-6">
                <service.icon size={28} className="text-[#C45B3E]" />
              </div>
              <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-[#2D1B0E] mb-3">
                {service.title}
              </h3>
              <p className="text-[#2D1B0E]/70 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
