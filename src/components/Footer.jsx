import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print py-10 border-t border-white/5 bg-[#060608] text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="font-display text-2xl text-white tracking-wider">
            {personalInfo.name.toUpperCase()}
          </span>
          <span className="text-zinc-600" aria-hidden="true">/</span>
          <span className="text-xs font-mono tracking-widest uppercase text-zinc-400">
            Robotics Software &amp; Computer Vision
          </span>
        </div>

        <div className="text-xs font-mono text-zinc-400 text-center">
          © {new Date().getFullYear()} {personalInfo.name} • B.Tech CSE, DCRUST Murthal (2029)
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex items-center gap-2 min-h-[40px] px-3 text-xs font-mono tracking-wider uppercase text-zinc-300 hover:text-crimson-400 transition-colors"
        >
          <span>BACK TO TOP</span>
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
