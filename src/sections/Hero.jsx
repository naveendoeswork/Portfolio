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
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 bg-crimson-600/25 rounded-full blur-[90px] pointer-events-none" />

            <div className="relative w-64 h-80 sm:w-72 sm:h-96 md:w-80 md:h-[440px] rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-b from-[#14141a] to-[#0c0c10] shadow-2xl flex flex-col justify-end group">
              {/* Subtle background tech grid */}
              <div className="absolute inset-0 bg-editorial-dot opacity-40 pointer-events-none" />

              {/* Extracted Transparent Portrait of Naveen */}
              <div className="relative w-full h-full flex items-end justify-center pt-4">
                <img
                  src="/naveen_portrait.png"
                  alt="Naveen - Robotics & Computer Vision Developer"
                  className="w-full h-full object-contain object-bottom relative z-10 transition-transform duration-500 group-hover:scale-[1.03] drop-shadow-[0_15px_35px_rgba(220,38,38,0.25)]"
                />
              </div>

              {/* Bottom Vignette Overlay & Telemetry Badge */}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/80 to-transparent z-20 pointer-events-none" />

              <div className="relative z-30 p-4 text-left border-t border-white/10 bg-[#0a0a0c]/90 backdrop-blur-md">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-crimson-400 font-bold tracking-wider uppercase">NAVEEN // LAB</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    ONLINE
                  </span>
                </div>
                <div className="text-[10px] font-mono text-zinc-400 mt-0.5">
                  Robotics • Computer Vision • Stock Markets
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
