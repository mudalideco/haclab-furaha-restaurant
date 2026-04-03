'use client';

import { motion } from 'framer-motion';
import { Flame, Star } from 'lucide-react';

const dishes = [
  {
    name: 'Swahili Chicken Biryani',
    description: 'Fragrant basmati rice layered with tender spiced chicken, slow-cooked with saffron, cardamom, and our secret blend of coastal spices. Served with kachumbari and raita.',
    price: '25,000 UGX',
    spice: 3,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop',
  },
  {
    name: 'Coconut Fish Curry',
    description: 'Fresh tilapia simmered in a rich coconut curry with turmeric, ginger, and fresh chili. A taste of the Indian Ocean, right here on Makerere Hill.',
    price: '30,000 UGX',
    spice: 2,
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&auto=format&fit=crop',
  },
  {
    name: 'Lamb Pilau',
    description: 'Aromatic rice cooked with tender lamb, whole spices, and caramelized onions. Our most requested dish — and for good reason.',
    price: '35,000 UGX',
    spice: 2,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop',
  },
  {
    name: 'Zanzibar Pizza',
    description: 'Crispy, stuffed flatbread filled with spiced meat, vegetables, and egg. A street food classic, elevated for your dining pleasure.',
    price: '15,000 UGX',
    spice: 1,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop',
  },
];

export default function SignatureDishes() {
  return (
    <section id="signature-dishes" className="section-padding bg-[#FFF3E8] swahili-pattern">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-[#2D1B0E] mb-4">
            Our Signature Dishes
          </h2>
          <div className="w-20 h-1 bg-[#C45B3E] mx-auto mb-4" />
          <p className="text-lg text-[#2D1B0E]/70 max-w-2xl mx-auto">
            Authentic Swahili flavors, crafted with passion and served with pride
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover-lift"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                  <span className="text-sm font-bold text-[#C45B3E]">{dish.price}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-[#2D1B0E]">
                    {dish.name}
                  </h3>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <Flame
                        key={i}
                        size={16}
                        className={i < dish.spice ? 'text-[#C45B3E] fill-[#C45B3E]' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-[#2D1B0E]/70 leading-relaxed">{dish.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <a href="#visit-us" className="btn-primary text-lg px-8 py-4">
            View Full Menu
            <Star size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
