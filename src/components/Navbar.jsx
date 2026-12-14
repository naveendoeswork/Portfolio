import React, { useState, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ onOpenResume }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      const sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.id)];
      let current = 'hero';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 backdrop-blur-md border-b ${
        isScrolled
          ? 'py-3 bg-[#0B0B0D]/90 border-white/10 shadow-2xl'
          : 'py-3.5 bg-[#0B0B0D]/80 border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Left: Brand Lockup */}
          <a
            href="#hero"
            className="flex items-center gap-2 group py-1 shrink-0"
            aria-label="Naveen - Back to top"
          >
            <span className="font-display text-2xl sm:text-3xl tracking-wider text-white group-hover:text-crimson-500 transition-colors leading-none">
              NAVEEN
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-crimson-500" aria-hidden="true" />
            <span className="hidden sm:inline-block text-[11px] font-mono tracking-wider text-zinc-400 border-l border-white/10 pl-2.5 ml-1">
              ROBOTICS &amp; CV
            </span>
          </a>

          {/* Center: Navigation with smooth sliding crimson underline */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center space-x-6 lg:space-x-8 text-xs font-medium tracking-widest uppercase"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group py-1.5 relative transition-colors ${
                    isActive ? 'text-white font-semibold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 right-0 h-0.5 bg-crimson-500 rounded-full origin-left transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Single Resume (PDF) + Subtle Status Pill */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#141418] hover:bg-[#1c1c24] border border-white/10 hover:border-crimson-500/50 text-xs font-mono tracking-wider uppercase text-zinc-200 hover:text-white transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-crimson-500" aria-hidden="true" />
              <span>RESUME (PDF)</span>
            </button>

            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141418] border border-white/10 text-[11px] font-mono tracking-wider text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-crimson-500" aria-hidden="true" />
              <span>OPEN TO INTERNSHIPS</span>
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg bg-[#141418] border border-white/10 text-[11px] font-mono uppercase text-zinc-200"
            >
              <FileText className="w-3.5 h-3.5 text-crimson-500" aria-hidden="true" />
              <span>RESUME (PDF)</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-[#141418] border border-white/10 text-zinc-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden bg-[#0B0B0D]/95 border-b border-white/10 px-5 pt-4 pb-6 space-y-1 mt-2"
        >
          <div className="pb-3 mb-2 border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
            <span>STATUS</span>
            <span className="text-crimson-500 font-semibold">OPEN TO INTERNSHIPS</span>
          </div>
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3 min-h-[44px] rounded-lg text-sm font-semibold tracking-wider uppercase transition-colors ${
                  isActive
                    ? 'text-white bg-crimson-950/30 border border-crimson-500/40'
                    : 'text-zinc-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-crimson-500" />}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
