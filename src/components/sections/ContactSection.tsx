'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, Clock, MapPin } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-[#3D2914] mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-[#3D2914]/70">
            We'd love to hear from you
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
            className="bg-[#FFF8E7] p-6 rounded-xl"
          >
            <div className="w-12 h-12 bg-[#C67C4E] rounded-full flex items-center justify-center mb-4">
              <Phone className="text-white" size={24} />
            </div>
            <h3 className="font-bold text-[#3D2914] mb-2">Phone</h3>
            <a href="tel:+256701690526" className="text-[#C67C4E] hover:underline">
              +256 701 690 526
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-[#FFF8E7] p-6 rounded-xl"
          >
            <div className="w-12 h-12 bg-[#C67C4E] rounded-full flex items-center justify-center mb-4">
              <Mail className="text-white" size={24} />
            </div>
            <h3 className="font-bold text-[#3D2914] mb-2">Email</h3>
            <p className="text-[#3D2914]/70">Visit us for orders</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#FFF8E7] p-6 rounded-xl"
          >
            <div className="w-12 h-12 bg-[#C67C4E] rounded-full flex items-center justify-center mb-4">
              <Clock className="text-white" size={24} />
            </div>
            <h3 className="font-bold text-[#3D2914] mb-2">Hours</h3>
            <p className="text-[#3D2914]/70">Mon-Sat: 7am-7pm</p>
            <p className="text-[#3D2914]/70">Sun: 8am-5pm</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-[#FFF8E7] p-6 rounded-xl"
          >
            <div className="w-12 h-12 bg-[#C67C4E] rounded-full flex items-center justify-center mb-4">
              <MapPin className="text-white" size={24} />
            </div>
            <h3 className="font-bold text-[#3D2914] mb-2">Location</h3>
            <p className="text-[#3D2914]/70">Valley Curve Rd</p>
            <p className="text-[#3D2914]/70">Ntinda, Kampala</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
