import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-[#0a0a0c]/90 backdrop-blur-md border-b border-white/10 shadow-2xl'
          : 'py-5 bg-transparent border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left: Bold Monogram / Name */}
          <a href="#hero" className="flex items-center gap-2 group">
            <span className="font-display text-2xl sm:text-3xl tracking-wider text-white group-hover:text-crimson-400 transition-colors">
              NAVEEN
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-crimson-500"></span>
          </a>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 text-xs font-medium tracking-widest uppercase text-zinc-400">
            <a href="#hero" className="hover:text-white transition-colors">Home</a>
            <a href="#projects" className="hover:text-white transition-colors">Selected Projects</a>
            <a href="#experience" className="hover:text-white transition-colors">Education & Process</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>

          {/* Right: Availability Status Badge */}
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141418] border border-white/10 text-[11px] font-mono tracking-wider text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-crimson-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-crimson-500"></span>
            </span>
            <span>{personalInfo.availability}</span>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="p-2 rounded-lg bg-[#141418] border border-white/10 text-zinc-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0c0c0f] border-b border-white/10 px-5 pt-4 pb-6 space-y-3 mt-3">
          <div className="pb-3 border-b border-white/5 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>STATUS</span>
            <span className="text-crimson-400 font-semibold">{personalInfo.availability}</span>
          </div>
          <a
            href="#hero"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold tracking-wider uppercase text-zinc-300 hover:text-white"
          >
            Home
          </a>
          <a
            href="#projects"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold tracking-wider uppercase text-zinc-300 hover:text-white"
          >
            Selected Projects
          </a>
          <a
            href="#experience"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold tracking-wider uppercase text-zinc-300 hover:text-white"
          >
            Education & Process
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold tracking-wider uppercase text-zinc-300 hover:text-white"
          >
            Contact
          </a>
        </div>
      )}
    </header>
  );
}
