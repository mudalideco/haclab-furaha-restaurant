'use client';

import { motion } from 'framer-motion';

const team = [
  {
    id: 1,
    name: 'Grace Nakato',
    role: 'Head Baker',
    bio: 'With 15 years of experience, Grace leads our baking team with passion and precision.',
    image: 'https://images.unsplash.com/photo-1595475207225-428b62bda831?w=400&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'David Okello',
    role: 'Pastry Chef',
    bio: 'David specializes in croissants and pastries, learning the craft in France.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Sarah Kemigisa',
    role: 'Cake Designer',
    bio: 'Sarah creates stunning custom cakes that are as beautiful as they are delicious.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop',
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="section-padding bg-[#FFF8E7]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-[#3D2914] mb-4">
            Meet Our Team
          </h2>
          <p className="text-lg text-[#3D2914]/70 max-w-2xl mx-auto">
            The passionate people behind Haven Bakery's delicious creations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-md hover-lift"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-[#3D2914] mb-1">
                  {member.name}
                </h3>
                <p className="text-[#C67C4E] font-semibold mb-3">{member.role}</p>
                <p className="text-[#3D2914]/70 text-sm">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
