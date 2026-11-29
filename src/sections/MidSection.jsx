import React from 'react';
import { GraduationCap, Code2, ArrowRight, Quote } from 'lucide-react';
import { educationData, skillsList, workProcess, personalQuote } from '../data/portfolioData';

export default function MidSection() {
  return (
    <section id="experience" className="py-24 relative border-t border-white/5 bg-[#0a0a0c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 3-Block Grid: Left (Education & Skills) | Middle (Work Process) | Right (Crimson Quote Card) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ================= LEFT BLOCK: EDUCATION & SKILLS ================= */}
          <div className="lg:col-span-4 space-y-10 text-left">
            {/* Education Sub-Section */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-widest uppercase text-crimson-400 mb-2">
                <GraduationCap className="w-4 h-4" />
                ACADEMICS & ROOTS
              </div>
              <h3 className="font-display text-3xl sm:text-4xl text-white tracking-tight mb-6">
                EDUCATION
              </h3>

              <div className="space-y-4">
                {educationData.map((edu, idx) => (
                  <div key={idx} className="p-5 rounded-xl editorial-card relative">
                    <div className="flex items-center justify-between text-[11px] font-mono text-crimson-400 mb-1">
                      <span>{edu.period}</span>
                    </div>
                    <h4 className="text-sm font-bold text-white tracking-wide uppercase">
                      {edu.degree}
                    </h4>
                    <div className="text-xs text-zinc-400 mt-0.5 font-mono">
                      {edu.institution}
                    </div>
                    <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                      {edu.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Sub-Section */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-widest uppercase text-crimson-400 mb-2">
                <Code2 className="w-4 h-4" />
                CORE STACK
              </div>
              <h3 className="font-display text-3xl sm:text-4xl text-white tracking-tight mb-4">
                SKILLS & TECH
              </h3>
              <p className="text-xs text-zinc-400 mb-4">
                Languages, microcontrollers, computer vision libraries, and analytical frameworks.
              </p>

              {/* Tag/Pill Grid */}
              <div className="flex flex-wrap gap-2">
                {skillsList.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium tracking-wider bg-[#141418] border border-white/10 text-zinc-300 hover:border-crimson-500/40 hover:text-white transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ================= MIDDLE BLOCK: WORK PROCESS (01 to 05) ================= */}
          <div className="lg:col-span-4 text-left">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-widest uppercase text-crimson-400 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-crimson-500"></span>
              METHODOLOGY
            </div>
            <h3 className="font-display text-3xl sm:text-4xl text-white tracking-tight mb-6">
              WORK PROCESS
            </h3>

            {/* Vertical Timeline */}
            <div className="relative pl-6 space-y-6">
              {/* Vertical Guide Line */}
              <div className="absolute left-2.5 top-3 bottom-4 w-0.5 bg-gradient-to-b from-crimson-600 via-crimson-900 to-zinc-800" />

              {workProcess.map((step, idx) => (
                <div key={idx} className="relative group">
                  {/* Step Node Marker */}
                  <div className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-[#111114] border-2 border-crimson-600 flex items-center justify-center group-hover:bg-crimson-600 transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>

                  <div className="p-4 rounded-xl editorial-card group-hover:border-crimson-600/40 transition-colors">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-display text-lg text-crimson-500">
                        {step.step}
                      </span>
                      <h4 className="font-display text-xl text-white tracking-tight">
                        {step.title}
                      </h4>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= RIGHT BLOCK: RICH CRIMSON QUOTE PANEL ================= */}
          <div className="lg:col-span-4 text-left">
            <div className="relative rounded-2xl bg-gradient-to-br from-crimson-900 via-crimson-950 to-[#1a0507] border border-crimson-700/50 p-8 sm:p-9 shadow-2xl overflow-hidden flex flex-col justify-between min-h-[460px]">
              
              {/* Giant Background Watermark Quotation Mark */}
              <div className="absolute -right-4 -bottom-8 select-none pointer-events-none text-crimson-600/10">
                <Quote className="w-48 h-48" />
              </div>

              <div>
                {/* Large Quotation Mark Icon */}
                <div className="w-12 h-12 rounded-xl bg-crimson-800/40 border border-crimson-600/40 flex items-center justify-center text-crimson-300 mb-6 shadow-inner">
                  <Quote className="w-6 h-6" />
                </div>

                <div className="text-[11px] font-mono tracking-widest uppercase text-crimson-300 font-bold mb-3">
                  PERSONAL PHILOSOPHY
                </div>

                {/* The Quote */}
                <blockquote className="text-base sm:text-lg text-white font-medium leading-relaxed mb-8">
                  "{personalQuote.quote}"
                </blockquote>
              </div>

              {/* Signature & Bottom Call-To-Action Line */}
              <div className="pt-6 border-t border-crimson-700/40 relative z-10">
                <div className="font-script text-4xl sm:text-5xl text-white tracking-wide mb-2 -rotate-2">
                  {personalQuote.signature}
                </div>
                <div className="text-[11px] font-mono tracking-widest uppercase text-crimson-300/90 font-semibold">
                  {personalQuote.actionText}
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
