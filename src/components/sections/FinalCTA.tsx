'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section id="final-cta" className="section-padding bg-[#1A5C5E] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 swahili-pattern opacity-10" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-[#D4A03C] blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#C45B3E] blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-white mb-6">
            Come Experience Furaha
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Your table is waiting. Taste the authentic Swahili flavors that have made us a Kampala favorite for over 7 years.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="tel:+256787379666" 
              className="inline-flex items-center gap-2 bg-[#C45B3E] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#A84A32] transition-colors shadow-lg"
            >
              <Phone size={20} />
              Call Now: +256 787 379 666
              <ArrowRight size={20} />
            </a>
            <a 
              href="https://www.facebook.com/furaharestaurant/" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-colors shadow-lg border border-white/20"
            >
              Find Us on Facebook
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
