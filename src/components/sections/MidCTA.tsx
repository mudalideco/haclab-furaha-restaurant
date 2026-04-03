'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function MidCTA() {
  return (
    <section id="reserve-table" className="py-16 bg-[#C45B3E] relative overflow-hidden">
      <div className="absolute inset-0 swahili-pattern opacity-10" />
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-white mb-4">
            Ready to Taste the Difference?
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Your table at Furaha is waiting. Experience authentic Swahili cuisine that has made us a Kampala favorite for over 7 years.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:+256787379666" className="bg-white text-[#C45B3E] font-bold text-lg px-8 py-4 rounded-lg hover:bg-[#FFF3E8] transition-all inline-flex items-center gap-2">
              Reserve Your Table
              <ArrowRight size={20} />
            </a>
            <a href="#signature-dishes" className="border-2 border-white text-white font-bold text-lg px-8 py-4 rounded-lg hover:bg-white/10 transition-all inline-flex items-center gap-2">
              View Our Menu
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
