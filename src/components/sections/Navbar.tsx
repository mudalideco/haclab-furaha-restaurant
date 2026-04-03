'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Our Story', href: '#our-story' },
  { label: 'Menu', href: '#signature-dishes' },
  { label: 'Catering', href: '#catering' },
  { label: 'Experience', href: '#the-experience' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit Us', href: '#visit-us' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#FFFAF5]/95 backdrop-blur-md shadow-md py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2">
            <span className="text-2xl font-bold font-[family-name:var(--font-heading)] text-[#C45B3E]">
              Furaha
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#2D1B0E] hover:text-[#C45B3E] transition-colors font-semibold relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C45B3E] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA & Phone */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="tel:+256787379666"
              className="flex items-center gap-2 text-[#2D1B0E] hover:text-[#C45B3E] transition-colors"
            >
              <Phone size={18} />
              <span className="font-medium">+256 787 379 666</span>
            </a>
            <a href="#visit-us" className="btn-primary">
              Reserve a Table
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 pb-4"
            >
              <div className="flex flex-col gap-4 bg-[#FFF8F0] rounded-xl p-4 shadow-lg">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-[#2D1B0E] hover:text-[#C45B3E] transition-colors font-semibold py-2"
                  >
                    {link.label}
                  </a>
                ))}
                <a href="tel:+256787379666" className="flex items-center gap-2 py-2 text-[#2D1B0E]">
                  <Phone size={18} />
                  <span>+256 787 379 666</span>
                </a>
                <a href="#visit-us" className="btn-primary text-center justify-center">
                  Reserve a Table
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
