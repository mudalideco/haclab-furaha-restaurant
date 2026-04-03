'use client';

import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-[#FFFAF5] pt-20 overflow-hidden">
      {/* Swahili Pattern Background */}
      <div className="absolute inset-0 swahili-pattern opacity-50" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-[#C45B3E] blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-[#1A5C5E] blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#FFF3E8] px-4 py-2 rounded-full mb-6">
              <MapPin size={16} className="text-[#C45B3E]" />
              <span className="text-sm font-semibold text-[#2D1B0E]">Makerere Hill, Kampala</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-heading)] text-[#2D1B0E] leading-tight mb-6">
              Where Swahili Flavors{' '}
              <span className="text-[#C45B3E]">Come Alive</span>
            </h1>

            <p className="text-lg text-[#2D1B0E]/80 mb-8 max-w-lg">
              Kampala&apos;s first world-class fine dining Swahili restaurant — authentic spices, warm hospitality, and unforgettable moments on Makerere Hill.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#signature-dishes" className="btn-primary text-lg px-8 py-4">
                View Our Menu
                <ArrowRight size={20} />
              </a>
              <a href="#catering" className="btn-secondary text-lg px-8 py-4">
                Book Catering
              </a>
            </div>

            {/* Quick Info */}
            <div className="flex items-center gap-8 mt-10 text-sm text-[#2D1B0E]/70">
              <div className="flex items-center gap-2">
                <Star size={16} className="text-[#D4A03C] fill-[#D4A03C]" />
                <span className="font-bold text-[#C45B3E]">5-Star Dining</span>
              </div>
              <div>
                <span className="block font-bold text-[#C45B3E]">11am – 10pm</span>
                <span>Open Daily</span>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop"
                alt="Authentic Swahili cuisine at Furaha Restaurant"
                className="w-full h-[500px] object-cover"
              />
              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm px-6 py-4 rounded-xl shadow-lg">
                <p className="text-[#C45B3E] font-bold text-2xl font-[family-name:var(--font-heading)]">27K+</p>
                <p className="text-[#2D1B0E]/70 text-sm">Happy Diners on Facebook</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
