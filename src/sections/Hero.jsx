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

          {/* Center Column: Futuristic Robotics & Vision Telemetry Card (No Photo) */}
          <div className="lg:col-span-4 flex justify-center order-first lg:order-none relative">
            {/* Crimson Radial Backlight */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 bg-crimson-600/20 rounded-full blur-[90px] pointer-events-none" />

            <div className="relative w-64 h-80 sm:w-72 sm:h-96 md:w-80 md:h-[440px] rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-b from-[#14141a] to-[#0c0c10] shadow-2xl flex flex-col justify-between p-5 text-left group">
              {/* Subtle background tech grid */}
              <div className="absolute inset-0 bg-editorial-dot opacity-40 pointer-events-none" />

              {/* Top Telemetry Header */}
              <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono">
                <div className="flex items-center gap-1.5 text-crimson-400 font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-crimson-500 animate-pulse" />
                  <span>PERCEPTION // CORE</span>
                </div>
                <span className="text-[10px] text-zinc-500">FPS: 32.4</span>
              </div>

              {/* Centerpiece: Clean Vector LiDAR Radar / Vision Reticle Graphic */}
              <div className="relative z-10 my-auto flex flex-col items-center justify-center py-6">
                <div className="relative w-44 h-44 rounded-full border border-crimson-600/30 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full border border-dashed border-crimson-600/20" />
                  <div className="w-16 h-16 rounded-full border border-crimson-500/40" />
                  
                  {/* Crosshairs */}
                  <div className="absolute w-full h-[1px] bg-crimson-600/20" />
                  <div className="absolute h-full w-[1px] bg-crimson-600/20" />
                  
                  {/* Rotating Radar Sweep */}
                  <div className="absolute inset-0 rounded-full border-t-2 border-crimson-500/70 animate-spin" style={{ animationDuration: '6s' }} />

                  {/* Target Lock Center */}
                  <div className="w-3 h-3 rounded-full bg-crimson-500 shadow-lg shadow-crimson-500/80" />
                </div>

                <div className="mt-4 text-center">
                  <div className="text-xs font-mono font-bold text-white tracking-wider">
                    TARGET LOCK: ACQUIRED
                  </div>
                  <div className="text-[10px] font-mono text-crimson-400 mt-0.5">
                    Centroid (cx: 324, cy: 241) | Area: 1420px²
                  </div>
                </div>
              </div>

              {/* Bottom Telemetry Status */}
              <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
                <span className="text-zinc-400">MCU: ESP32-WROOM</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  TELEMETRY OK
                </span>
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
