'use client';

import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function SpecialsSection() {
  return (
    <section id="specials" className="section-padding bg-[#C67C4E]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl p-8 md:p-12 shadow-2xl"
        >
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="text-[#D4A84B]" size={24} />
            <span className="text-[#D4A84B] font-semibold uppercase tracking-wider">Today's Special</span>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-[#3D2914] mb-4">
                Fresh Blueberry Scones
              </h2>
              <p className="text-lg text-[#3D2914]/80 mb-6">
                Buttery scones loaded with fresh blueberries and a light lemon glaze. 
                Made fresh this morning and available until sold out.
              </p>
              <div className="flex items-center gap-4">
                <span className="text-3xl font-bold text-[#C67C4E]">UGX 8,000</span>
                <span className="text-[#3D2914]/50 line-through">UGX 12,000</span>
                <span className="bg-[#D4A84B] text-white px-3 py-1 rounded-full text-sm font-bold">33% OFF</span>
              </div>
              <a href="#products" className="btn-primary mt-8 inline-flex">
                Order Now
                <ArrowRight size={18} />
              </a>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1509365390695-33aee754301f?w=600&auto=format&fit=crop"
                alt="Fresh blueberry scones"
                className="w-full h-64 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
