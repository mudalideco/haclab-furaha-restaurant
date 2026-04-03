'use client';

import { motion } from 'framer-motion';
import { Utensils, PartyPopper, Cookie, Gift } from 'lucide-react';

const products = [
  {
    id: 1,
    title: 'Fresh Bread',
    description: 'Sourdough, brown bread, white bread, and specialty loaves baked fresh every morning.',
    price: 'UGX 8,000 - 25,000',
    icon: Utensils,
    image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=600&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Pastries',
    description: 'Croissants, muffins, scones, cinnamon rolls, and more. Perfect for breakfast or tea time.',
    price: 'UGX 3,000 - 12,000',
    icon: Cookie,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Cakes',
    description: 'Birthday cakes, wedding cakes, and custom designs made to your specifications.',
    price: 'UGX 80,000 - 500,000',
    icon: PartyPopper,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Special Orders',
    description: 'Catering, bulk orders, and events. Let us bring our baking magic to your special occasion.',
    price: 'Custom Quote',
    icon: Gift,
    image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600&auto=format&fit=crop',
  },
];

export default function ProductsGrid() {
  return (
    <section id="products" className="section-padding bg-[#FDF6E9]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-[#3D2914] mb-4">
            Our Products
          </h2>
          <p className="text-lg text-[#3D2914]/70 max-w-2xl mx-auto">
            Fresh from our oven to your table. Every item is made with the finest ingredients and baked with care.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-xl overflow-hidden shadow-md hover-lift"
            >
              <div className="grid md:grid-cols-2">
                <div className="relative h-48 md:h-full overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:hidden" />
                </div>
                <div className="p-6 flex flex-col justify-center">
                  <div className="w-12 h-12 bg-[#FFF8E7] rounded-full flex items-center justify-center mb-4">
                    <product.icon className="text-[#C67C4E]" size={24} />
                  </div>
                  <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-[#3D2914] mb-2">
                    {product.title}
                  </h3>
                  <p className="text-[#3D2914]/70 mb-3 text-sm">
                    {product.description}
                  </p>
                  <p className="text-[#C67C4E] font-bold">
                    {product.price}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
