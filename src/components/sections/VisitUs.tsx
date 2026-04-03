'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Globe } from 'lucide-react';

export default function VisitUs() {
  return (
    <section id="visit-us" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-[#2D1B0E] mb-4">
            Visit Furaha
          </h2>
          <div className="w-20 h-1 bg-[#C45B3E] mx-auto mb-4" />
          <p className="text-lg text-[#2D1B0E]/70 max-w-2xl mx-auto">
            We&apos;d love to welcome you. Here&apos;s how to find us.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Map Placeholder + Address */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="rounded-2xl overflow-hidden shadow-lg h-80 bg-[#FFF3E8] flex items-center justify-center mb-8">
              <div className="text-center">
                <MapPin size={48} className="text-[#C45B3E] mx-auto mb-4" />
                <p className="text-[#2D1B0E] font-bold text-lg">Plot 112 Block 9 Kagugube Road</p>
                <p className="text-[#2D1B0E]/70">Makerere Hill, Kampala, Uganda</p>
                <a
                  href="https://maps.google.com/?q=Makerere+Hill+Kampala+Uganda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-4 inline-block"
                >
                  Get Directions
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin size={20} className="text-[#C45B3E] mt-1 flex-shrink-0" />
                <div>
                  <p className="font-bold text-[#2D1B0E]">Address</p>
                  <p className="text-[#2D1B0E]/70">Plot 112 Block 9 Kagugube Road, Makerere Hill, Kampala, Uganda</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone size={20} className="text-[#C45B3E] mt-1 flex-shrink-0" />
                <div>
                  <p className="font-bold text-[#2D1B0E]">Phone</p>
                  <p className="text-[#2D1B0E]/70">+256 787 379 666</p>
                  <p className="text-[#2D1B0E]/70">+256 757 733 631</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock size={20} className="text-[#C45B3E] mt-1 flex-shrink-0" />
                <div>
                  <p className="font-bold text-[#2D1B0E]">Opening Hours</p>
                  <p className="text-[#2D1B0E]/70">Monday – Sunday: 11:00 AM – 10:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-[#FFF8F0] rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-[#2D1B0E] mb-6">
                Send Us a Message
              </h3>
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-[#2D1B0E] mb-1">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-lg border border-[#E8DDD0] bg-white focus:outline-none focus:ring-2 focus:ring-[#C45B3E] text-[#2D1B0E]"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[#2D1B0E] mb-1">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-lg border border-[#E8DDD0] bg-white focus:outline-none focus:ring-2 focus:ring-[#C45B3E] text-[#2D1B0E]"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-[#2D1B0E] mb-1">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-[#E8DDD0] bg-white focus:outline-none focus:ring-2 focus:ring-[#C45B3E] text-[#2D1B0E]"
                    placeholder="Tell us about your reservation or event..."
                  />
                </div>
                <button type="submit" className="btn-primary w-full justify-center text-lg">
                  Send Message
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-[#E8DDD0]">
                <p className="text-sm text-[#2D1B0E]/70 mb-3">Or reach us on social media:</p>
                <div className="flex gap-3">
                  <a href="https://www.facebook.com/furaharestaurant/" target="_blank" rel="noopener noreferrer" className="px-4 h-10 bg-[#C45B3E] rounded-lg flex items-center justify-center text-white hover:bg-[#A84A32] transition-colors text-sm font-bold">
                    f
                  </a>
                  <a href="https://www.tiktok.com/@furaharestaurantofficial" target="_blank" rel="noopener noreferrer" className="px-4 h-10 bg-[#C45B3E] rounded-lg flex items-center justify-center text-white hover:bg-[#A84A32] transition-colors text-sm font-bold">
                    TT
                  </a>
                  <a href="https://ug.linkedin.com/company/furaha-restaurant" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#C45B3E] rounded-lg flex items-center justify-center text-white hover:bg-[#A84A32] transition-colors">
                    <Globe size={18} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
