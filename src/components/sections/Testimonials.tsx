'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "The biryani here is unlike anything else in Kampala. You can taste the authenticity in every bite. My family drives from Entebbe just for this.",
    name: "Amina N.",
    role: "Regular Diner",
    rating: 5,
  },
  {
    id: 2,
    quote: "We hired Furaha for our wedding reception and the food was absolutely incredible. Every guest asked who catered. The coconut fish curry was the star of the night.",
    name: "David & Grace K.",
    role: "Wedding Catering Client",
    rating: 5,
  },
  {
    id: 3,
    quote: "I come here every week after work. The atmosphere is so relaxing, and the staff remembers my order. It feels like a second home.",
    name: "Joseph M.",
    role: "Weekly Regular",
    rating: 5,
  },
  {
    id: 4,
    quote: "Best Swahili food in Kampala, hands down. The pilau is perfection and the portions are generous. Highly recommend for anyone who loves real flavors.",
    name: "Fatuma A.",
    role: "Food Enthusiast",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-[#2D1B0E] mb-4">
            What Our Guests Say
          </h2>
          <div className="w-20 h-1 bg-[#C45B3E] mx-auto mb-4" />
          <p className="text-lg text-[#2D1B0E]/70 max-w-2xl mx-auto">
            Join 27,000+ happy diners on our journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#FFF8F0] p-8 rounded-2xl shadow-md relative"
            >
              <Quote size={32} className="text-[#C45B3E]/20 absolute top-4 right-4" />
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="fill-[#D4A03C] text-[#D4A03C]" size={18} />
                ))}
              </div>
              <p className="text-[#2D1B0E]/80 mb-6 italic leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p>
              <div>
                <p className="font-bold text-[#2D1B0E]">{testimonial.name}</p>
                <p className="text-sm text-[#8B7355]">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
