'use client';

import { motion } from 'framer-motion';
import { Calendar, UtensilsCrossed, PartyPopper, Building2 } from 'lucide-react';

const services = [
  {
    icon: PartyPopper,
    title: 'Weddings & Receptions',
    description: 'Full-service catering with custom menus tailored to your special day. From intimate ceremonies to grand celebrations.',
  },
  {
    icon: Building2,
    title: 'Corporate Events',
    description: 'Professional catering for meetings, conferences, and team gatherings. Impress your clients and energize your team.',
  },
  {
    icon: Calendar,
    title: 'Anniversaries & Celebrations',
    description: 'Special occasion menus crafted to make your milestone moments unforgettable. Let us handle the food while you enjoy.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Graduations & Milestones',
    description: 'Celebrate achievements with flavors worth remembering. Custom menus for any size gathering.',
  },
];

export default function CateringServices() {
  return (
    <section id="catering" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-[#2D1B0E] mb-6">
              Bring Furaha to Your Event
            </h2>
            <div className="w-20 h-1 bg-[#C45B3E] mb-6" />
            <p className="text-lg text-[#2D1B0E]/80 mb-8 leading-relaxed">
              Let us make your next celebration unforgettable. From intimate family gatherings to large corporate events, Furaha&apos;s catering service brings authentic Swahili cuisine directly to you. Every catering order is prepared fresh with the same care and authenticity you&apos;d experience at our restaurant.
            </p>

            <div className="space-y-6">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-[#FFF3E8] rounded-xl flex items-center justify-center">
                    <service.icon size={24} className="text-[#C45B3E]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#2D1B0E] mb-1">{service.title}</h3>
                    <p className="text-[#2D1B0E]/70">{service.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8">
              <a href="tel:+256787379666" className="btn-primary text-lg px-8 py-4">
                Call to Book Catering
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1555244162-803834f70033?w=800&auto=format&fit=crop"
                alt="Furaha catering service for events and celebrations"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm px-6 py-4 rounded-xl shadow-lg">
                <p className="text-[#C45B3E] font-bold text-lg">Contact Us</p>
                <p className="text-[#2D1B0E]/70 text-sm">+256 787 379 666</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
