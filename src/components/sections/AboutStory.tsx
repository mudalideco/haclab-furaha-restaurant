'use client';

import { motion } from 'framer-motion';

export default function AboutStory() {
  return (
    <section id="our-story" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-[#2D1B0E] mb-6">
              The Furaha Story
            </h2>
            <div className="w-20 h-1 bg-[#C45B3E] mb-6" />
            <p className="text-lg text-[#2D1B0E]/80 mb-4 leading-relaxed">
              On Kagugube Road, opposite Makerere University Hospital, you&apos;ll find a place where the aroma of cardamom and coconut rice fills the air. Furaha Restaurant &amp; Lounge has been Kampala&apos;s home for authentic Swahili cuisine since 2019 — bringing the coastal flavors of Zanzibar, Mombasa, and Lamu to the heart of Uganda.
            </p>
            <p className="text-lg text-[#2D1B0E]/80 mb-4 leading-relaxed">
              Every dish tells a story. Our recipes carry the warmth of Swahili hospitality — slow-cooked pilau with hand-ground spices, fresh seafood in rich coconut curry, and the kind of biryani that makes you close your eyes after the first bite.
            </p>
            <p className="text-lg text-[#2D1B0E]/80 leading-relaxed">
              But Furaha is more than food. It&apos;s the feeling you get when you walk in — the cool, laid-back atmosphere, the friendly faces, the sense that you&apos;re exactly where you should be. That&apos;s what &quot;furaha&quot; means: happiness. And we serve it with every plate.
            </p>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop"
                alt="Furaha Restaurant interior with warm Swahili-inspired decor"
                className="w-full h-[400px] object-cover"
              />
              {/* Experience Badge */}
              <div className="absolute top-6 right-6 bg-[#C45B3E] text-white px-6 py-4 rounded-xl">
                <p className="text-3xl font-bold font-[family-name:var(--font-heading)]">7+</p>
                <p className="text-sm">Years of Flavor</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
