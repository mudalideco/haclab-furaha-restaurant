'use client';

import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, Globe } from 'lucide-react';

const footerLinks = {
  menu: [
    { label: 'Our Story', href: '#our-story' },
    { label: 'Signature Dishes', href: '#signature-dishes' },
    { label: 'Catering', href: '#catering' },
    { label: 'The Experience', href: '#the-experience' },
  ],
  explore: [
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Why Furaha', href: '#why-furaha' },
    { label: 'FAQ', href: '#faq' },
  ],
  contact: [
    { label: 'Visit Us', href: '#visit-us' },
    { label: 'Call Now', href: 'tel:+256787379666' },
    { label: 'Facebook', href: 'https://www.facebook.com/furaharestaurant/' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@furaharestaurantofficial' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#2D1B0E] text-white py-12">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-bold font-[family-name:var(--font-heading)] text-[#C45B3E]">
                Furaha
              </span>
            </div>
            <p className="text-white/70 mb-4 max-w-xs">
              Kampala&apos;s first world-class fine dining Swahili restaurant. Authentic spices, warm hospitality, and unforgettable moments on Makerere Hill.
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/furaharestaurant/" target="_blank" rel="noopener noreferrer" className="px-3 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-[#C45B3E] transition-colors text-sm font-bold">
                f
              </a>
              <a href="https://www.tiktok.com/@furaharestaurantofficial" target="_blank" rel="noopener noreferrer" className="px-3 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-[#C45B3E] transition-colors text-sm font-bold">
                TT
              </a>
              <a href="https://ug.linkedin.com/company/furaha-restaurant" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-[#C45B3E] transition-colors">
                <Globe size={18} />
              </a>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h3 className="font-bold mb-4 text-[#C45B3E]">Explore</h3>
            <ul className="space-y-2">
              {footerLinks.menu.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-white/70 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Discover */}
          <div>
            <h3 className="font-bold mb-4 text-[#C45B3E]">Discover</h3>
            <ul className="space-y-2">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-white/70 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold mb-4 text-[#C45B3E]">Contact</h3>
            <div className="space-y-3 text-white/70">
              <div className="flex items-start gap-2">
                <Phone size={16} className="mt-1 flex-shrink-0" />
                <div>
                  <a href="tel:+256787379666" className="hover:text-white block">+256 787 379 666</a>
                  <a href="tel:+256757733631" className="hover:text-white block">+256 757 733 631</a>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Plot 112 Block 9 Kagugube Road, Makerere Hill, Kampala</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>11am – 10pm Daily</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            &copy; {new Date().getFullYear()} Furaha Restaurant &amp; Lounge. All rights reserved.
          </p>
          <p className="text-sm text-white/50">
            Powered by{' '}
            <a
              href="https://haclab.net"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-medium"
            >
              Haclab Co Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
