'use client';

import { motion } from 'framer-motion';
import { Users, Calendar, Award, Utensils } from 'lucide-react';

const stats = [
  { icon: Users, value: '27K+', label: 'Facebook Community', color: '#C45B3E' },
  { icon: Calendar, value: '7+', label: 'Years Serving Kampala', color: '#D4A03C' },
  { icon: Award, value: '5-Star', label: 'Dining Experience', color: '#1A5C5E' },
  { icon: Utensils, value: 'Authentic', label: 'Swahili Recipes', color: '#D4756B' },
];

export default function TrustBar() {
  return (
    <section className="bg-[#1A5C5E] py-8">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <stat.icon size={28} className="mb-2" style={{ color: stat.color }} />
              <p className="text-2xl font-bold font-[family-name:var(--font-heading)] text-white">
                {stat.value}
              </p>
              <p className="text-sm text-white/70">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
