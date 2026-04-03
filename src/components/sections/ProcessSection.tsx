'use client';

import { motion } from 'framer-motion';
import { Sun, Leaf, Heart, Flame } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'We Start Early',
    description: 'Our bakers arrive before dawn to prepare fresh doughs.',
    icon: Sun,
  },
  {
    id: 2,
    title: 'Fresh Ingredients',
    description: 'We source the finest flour, butter, and local ingredients.',
    icon: Leaf,
  },
  {
    id: 3,
    title: 'Handcrafted with Love',
    description: 'Every item is shaped by hand with attention to detail.',
    icon: Heart,
  },
  {
    id: 4,
    title: 'Baked to Perfection',
    description: 'Our ovens transform dough into golden perfection.',
    icon: Flame,
  },
];

export default function ProcessSection() {
  return (
    <section id="how-its-made" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-[#3D2914] mb-4">
            How It's Made
          </h2>
          <p className="text-lg text-[#3D2914]/70 max-w-2xl mx-auto">
            From our kitchen to your table — the journey of every Haven Bakery item
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting Line - Desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-[#E8DCC8] -translate-y-1/2" />
          
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Icon Circle */}
                <div className="relative z-10 w-20 h-20 bg-[#FFF8E7] rounded-full flex items-center justify-center mb-4 shadow-lg border-4 border-white">
                  <step.icon className="text-[#C67C4E]" size={32} />
                </div>
                
                {/* Step Number */}
                <div className="absolute top-0 right-[calc(50%-40px)] md:right-auto md:left-[calc(50%-40px)] w-8 h-8 bg-[#C67C4E] text-white rounded-full flex items-center justify-center text-sm font-bold z-20">
                  {step.id}
                </div>

                <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-[#3D2914] mb-2">
                  {step.title}
                </h3>
                <p className="text-[#3D2914]/70 text-sm">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
