'use client';

import { motion } from 'framer-motion';
import { MapPin, Car, Clock, Phone } from 'lucide-react';

export default function LocationSection() {
  return (
    <section id="location" className="section-padding bg-[#FFF8E7]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-[#3D2914] mb-4">
            Visit Us
          </h2>
          <p className="text-lg text-[#3D2914]/70">
            Find us in the heart of Ntinda
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Location Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#C67C4E]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="text-[#C67C4E]" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-[#3D2914] text-lg">Address</h3>
                <p className="text-[#3D2914]/70">Valley Curve Road, Ntinda Kigowa Rd</p>
                <p className="text-[#3D2914]/70">Kampala, Uganda</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#C67C4E]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Clock className="text-[#C67C4E]" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-[#3D2914] text-lg">Opening Hours</h3>
                <p className="text-[#3D2914]/70">Monday - Saturday: 7:00 AM - 7:00 PM</p>
                <p className="text-[#3D2914]/70">Sunday: 8:00 AM - 5:00 PM</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#C67C4E]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Car className="text-[#C67C4E]" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-[#3D2914] text-lg">Parking</h3>
                <p className="text-[#3D2914]/70">Free parking available in front of the bakery</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#C67C4E]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="text-[#C67C4E]" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-[#3D2914] text-lg">Phone</h3>
                <a href="tel:+256701690526" className="text-[#C67C4E] font-semibold hover:underline">
                  +256 701 690 526
                </a>
              </div>
            </div>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl overflow-hidden shadow-lg h-[400px] relative"
          >
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&auto=format&fit=crop"
              alt="Haven Bakery Location"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#3D2914]/30 flex items-center justify-center">
              <a 
                href="https://maps.google.com/?q=Valley+Curve+Road+Ntinda+Kampala+Uganda"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white px-6 py-3 rounded-xl font-semibold text-[#3D2914] hover:bg-[#C67C4E] hover:text-white transition-colors shadow-lg"
              >
                Open in Maps
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
