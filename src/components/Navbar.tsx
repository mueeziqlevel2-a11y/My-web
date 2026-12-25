import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Interests', href: '#hobbies' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#f6f5f1]/95 border-b border-zinc-300/80 shadow-sm shadow-zinc-900/5'
          : 'bg-[#f6f5f1]/85 border-b border-zinc-200/70'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#"
          id="nav-logo"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0e1015] whitespace-nowrap shrink-0 hover:text-blue-700 transition-colors"
        >
          Mueez Ahmed
        </a>

        {/* Zone 2: Clean Typography Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-[#0e1015] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            id="open-resume-btn"
            onClick={onOpenResume}
            className="px-4 py-2 bg-[#0e1015] hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Resume
          </button>
        </div>

        {/* Mobile Controls (touch-friendly >= 40px targets) */}
        <div className="flex items-center gap-2 md:hidden shrink-0">
          <button
            id="open-resume-mobile-btn"
            onClick={onOpenResume}
            className="min-h-[40px] px-3.5 py-2 bg-[#0e1015] hover:bg-blue-700 text-white text-xs font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            Resume
          </button>
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#0e1015] hover:bg-zinc-200/70 border border-zinc-300 bg-white rounded-lg cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Crisp Cobalt-to-Obsidian Scroll Progress Hairline */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#0e1015] via-blue-700 to-blue-500"
        style={{ scaleX }}
        aria-hidden="true"
      />

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-zinc-200 px-4 py-3 space-y-1 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-3 text-sm font-medium text-zinc-800 hover:text-[#0e1015] hover:bg-zinc-100 rounded-lg"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
