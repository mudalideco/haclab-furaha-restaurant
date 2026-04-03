'use client';

import { motion } from 'framer-motion';

export default function WelcomeSection() {
  return (
    <section id="welcome" className="section-padding bg-[#FFF8E7]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-[#3D2914] mb-6">
            Welcome to Haven Bakery
          </h2>
          <div className="w-24 h-1 bg-[#C67C4E] mx-auto mb-6" />
          <p className="text-lg text-[#3D2914]/80 leading-relaxed">
            For years, Haven Bakery has been a warm corner of Ntinda where the smell of 
            fresh bread brings neighbors together. We believe baking is more than a craft—it's 
            a way to show our community that we care. Every croissant, every loaf, every cake 
            is made with ingredients you can trust and love you can taste.
          </p>
          <p className="text-lg text-[#3D2914]/80 mt-4 leading-relaxed">
            Whether you're grabbing a quick morning pastry or ordering a custom cake for your 
            special day, we welcome you like family.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
