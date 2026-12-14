import React, { useRef } from 'react';
import { ArrowRight, ArrowUpRight, FileText, Mail, MapPin } from 'lucide-react';
import { Github, Linkedin } from '../components/Icons';
import HeroBento from '../components/HeroBento';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const spotlightRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = spotlightRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.background = `radial-gradient(560px circle at ${x}px ${y}px, rgba(230, 57, 70, 0.08), transparent 55%)`;
  };

  const handleMouseLeave = () => {
    if (spotlightRef.current) {
      spotlightRef.current.style.background = 'transparent';
    }
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-white/5 bg-[#0B0B0D]"
    >
      {/* Coordinate Grid Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-coordinate-grid opacity-[0.04] pointer-events-none"
      />

      {/* Lightweight Cursor-Tracking Crimson Spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="hidden md:block absolute inset-0 pointer-events-none transition-[background] duration-150"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Hero Column: Crisp Engineering Positioning */}
          <div className="lg:col-span-5 text-left space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-mono font-semibold tracking-widest uppercase text-crimson-500 block">
                // AUTONOMOUS SYSTEMS &amp; PERCEPTION
              </span>

              <div className="font-display text-6xl sm:text-7xl md:text-8xl tracking-tight text-white leading-[0.9]">
                {personalInfo.name.toUpperCase()}
              </div>

              <div className="text-xs sm:text-sm font-mono font-semibold tracking-wide text-zinc-300 pt-1">
                {personalInfo.role} • {personalInfo.educationSummary}
              </div>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-[26px] font-bold text-white leading-snug tracking-tight max-w-xl">
              Building Autonomous Systems Through Computer Vision, Robotics &amp; Embedded Control.
            </h1>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-lg">
              Developing OpenCV 3D pose estimation pipelines, ROS 2 Humble experiments, and PID-tuned microcontroller hardware—bridging perception algorithms with physical robot motion.
            </p>

            {/* Location Badge (Internship pill stays once in Navbar) */}
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141418] border border-white/10 text-xs font-mono text-zinc-300">
                <MapPin className="w-3.5 h-3.5 text-crimson-500" aria-hidden="true" />
                <span>{personalInfo.location}</span>
              </span>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 min-h-[44px] rounded-lg text-xs font-bold tracking-widest uppercase bg-crimson-500 hover:bg-crimson-600 text-white transition-colors shadow-lg shadow-crimson-950/50"
              >
                <span>EXPLORE WORK</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-lg text-xs font-semibold tracking-wider uppercase editorial-card text-zinc-100 hover:text-white"
              >
                <FileText className="w-4 h-4 text-crimson-500" aria-hidden="true" />
                <span>VIEW RESUME (PDF)</span>
              </button>
            </div>

            {/* Direct Social Strip */}
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-zinc-400">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-1 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4 text-zinc-300" aria-hidden="true" />
                <span>github.com/{personalInfo.socials.githubUsername}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>

              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-1 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4 text-zinc-300" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${personalInfo.socials.email}`}
                className="inline-flex items-center gap-1.5 py-1 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-zinc-300" aria-hidden="true" />
                <span>{personalInfo.socials.email}</span>
              </a>
            </div>
          </div>

          {/* Right Hero Column: 3 Interactive Robotics Bento Widgets */}
          <div className="lg:col-span-7">
            <HeroBento />
          </div>
        </div>
      </div>
    </section>
  );
}
