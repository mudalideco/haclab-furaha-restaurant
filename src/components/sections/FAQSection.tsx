'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What are your opening hours?',
    answer: 'We\'re open daily from 11:00 AM to 10:00 PM. Whether it\'s a lunch break or a late dinner, Furaha is ready to serve you.',
  },
  {
    question: 'Do you offer delivery?',
    answer: 'Yes! We offer delivery within the greater Kampala area. Call us at +256 787 379 666 to place your order and arrange delivery.',
  },
  {
    question: 'How do I book catering for my event?',
    answer: 'Contact us at +256 787 379 666 or visit our restaurant to discuss your event. We offer custom menus for weddings, corporate events, graduations, and more. We recommend booking at least one week in advance.',
  },
  {
    question: 'Is there parking available?',
    answer: 'Yes, there is parking available near our location on Kagugube Road, Makerere Hill. It\'s easy to find and conveniently located.',
  },
  {
    question: 'Do you accommodate dietary restrictions?',
    answer: 'We do our best to accommodate dietary needs. Please let us know about any allergies or restrictions when ordering, and our kitchen team will work with you to find suitable options.',
  },
  {
    question: 'Can I host a private event at Furaha?',
    answer: 'Absolutely! We offer private dining spaces for special occasions. Contact us to discuss your requirements, group size, and menu preferences.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-[#FFF3E8] swahili-pattern">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-[#2D1B0E] mb-4">
            Frequently Asked Questions
          </h2>
          <div className="w-20 h-1 bg-[#C45B3E] mx-auto mb-4" />
          <p className="text-lg text-[#2D1B0E]/70">
            Got questions? We&apos;ve got answers
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white rounded-xl overflow-hidden shadow-md"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left"
              >
                <span className="font-semibold text-[#2D1B0E]">{faq.question}</span>
                <ChevronDown
                  className={`text-[#C45B3E] transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  size={20}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-4 text-[#2D1B0E]/80">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
