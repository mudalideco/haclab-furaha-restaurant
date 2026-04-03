'use client';

import { motion } from 'framer-motion';
import { Heart, Users, Sparkles } from 'lucide-react';

export default function TheExperience() {
  return (
    <section id="the-experience" className="section-padding bg-[#1A5C5E] relative overflow-hidden">
      <div className="absolute inset-0 swahili-pattern opacity-10" />
      
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&auto=format&fit=crop"
                alt="Fine dining experience at Furaha Restaurant"
                className="w-full h-[450px] object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-white mb-6">
              More Than a Meal — <span className="text-[#D4A03C]">An Experience</span>
            </h2>
            <div className="w-20 h-1 bg-[#D4A03C] mb-6" />
            <p className="text-lg text-white/80 mb-6 leading-relaxed">
              Step into Furaha and feel the difference. Our five-star dining space combines the elegance of fine dining with the warmth of a Swahili home. Carved wooden accents, soft lighting, and the gentle hum of conversation create an atmosphere that&apos;s both refined and relaxed.
            </p>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              Whether you&apos;re celebrating a special occasion or simply craving something extraordinary, Furaha delivers an experience that stays with you long after the last bite.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { icon: Heart, label: 'Warm Hospitality', desc: 'Every guest feels at home' },
                { icon: Users, label: 'Laid-Back Vibe', desc: 'Premium without pretension' },
                { icon: Sparkles, label: 'Five-Star Quality', desc: 'World-class standards' },
              ].map((item, i) => (
                <div key={item.label} className="text-center">
                  <item.icon size={32} className="text-[#D4A03C] mx-auto mb-3" />
                  <p className="text-white font-bold mb-1">{item.label}</p>
                  <p className="text-white/60 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
