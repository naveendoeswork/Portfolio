import React from 'react';
import { ArrowRight, ArrowUpRight, MapPin, Sparkles } from 'lucide-react';
import { Github } from '../components/Icons';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Subtle Noise & Dots */}
      <div className="absolute inset-0 bg-editorial-dot opacity-80 pointer-events-none" />

      {/* Giant Crimson Condensed Display Wordmark in Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center select-none pointer-events-none z-0">
        <h1 className="font-display text-[15vw] sm:text-[18vw] leading-none tracking-tight text-crimson-900/[0.12] whitespace-nowrap">
          {personalInfo.heroDisplayWordmark}
        </h1>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Main 3-Column Layout: Left Bio | Center Portrait | Right Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Greeting, Name, Role, Bio & CTA */}
          <div className="lg:col-span-5 text-left space-y-6">
            <div className="space-y-1">
              <span className="font-script text-3xl sm:text-4xl text-crimson-500 block -rotate-1">
                {personalInfo.greeting}
              </span>
              <h2 className="font-display text-6xl sm:text-7xl md:text-8xl tracking-tight text-white leading-none">
                {personalInfo.name.toUpperCase()}
              </h2>
              <div className="pt-2 text-xs sm:text-sm font-bold tracking-widest uppercase text-crimson-400">
                {personalInfo.role}
              </div>
            </div>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-md">
              {personalInfo.bio}
            </p>

            {/* Location & Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141418] border border-white/10 text-xs font-mono text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-crimson-500 animate-pulse" />
              <span>LOCATED IN {personalInfo.location}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-xs font-bold tracking-widest uppercase bg-crimson-600 hover:bg-crimson-500 text-white transition-all shadow-lg shadow-crimson-900/40"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-semibold tracking-wider uppercase editorial-card text-zinc-200 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repos</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>
          </div>

          {/* Center Column: High-Contrast Developer Portrait Graphic with Crimson Glow & Dark Vignette */}
          <div className="lg:col-span-4 flex justify-center order-first lg:order-none relative">
            {/* Crimson Radial Backlight */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 bg-crimson-600/20 rounded-full blur-[90px] pointer-events-none" />

            <div className="relative w-64 h-80 sm:w-72 sm:h-96 md:w-80 md:h-[420px] rounded-2xl overflow-hidden border border-white/10 bg-[#0e0e12] shadow-2xl flex flex-col justify-end">
              {/* High-Contrast Stylized Portrait Silhouette / Lab Artwork */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent z-10" />
              
              {/* Stylized Visual / Silhouette Element */}
              <div className="absolute inset-0 flex items-center justify-center p-6 opacity-90">
                <svg className="w-full h-full text-zinc-700" viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="100" cy="75" r="42" fill="#1c1c24" stroke="#dc2626" strokeWidth="2" strokeDasharray="4 4" />
                  <circle cx="100" cy="75" r="32" fill="#24242e" />
                  <path d="M40 210C40 160 70 140 100 140C130 140 160 160 160 210" fill="#1a1a22" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                  {/* Digital Reticle / Eye Sensor */}
                  <circle cx="100" cy="75" r="8" fill="#dc2626" />
                  <path d="M70 75H130M100 45V105" stroke="#ef4444" strokeWidth="1.5" strokeOpacity="0.6" />
                </svg>
              </div>

              {/* Bottom Vignette Overlay & Telemetry Badge */}
              <div className="relative z-20 p-4 text-left border-t border-white/10 bg-[#0a0a0c]/80 backdrop-blur-md">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-crimson-400 font-semibold tracking-wider uppercase">NAVEEN // LAB</span>
                  <span className="text-zinc-400">STATUS: ACTIVE</span>
                </div>
                <div className="text-[10px] font-mono text-zinc-500 mt-0.5">
                  Robotics • Computer Vision • Financial Markets
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 3 Stacked Highlight Metrics with Bold Red Numbers */}
          <div className="lg:col-span-3 space-y-5 text-left">
            {personalInfo.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl editorial-card relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-crimson-600 transition-all group-hover:w-1.5" />
                <div className="font-display text-5xl sm:text-6xl text-crimson-500 leading-none tracking-tight">
                  {metric.value}
                </div>
                <div className="text-xs font-semibold tracking-widest uppercase text-zinc-300 mt-2">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
