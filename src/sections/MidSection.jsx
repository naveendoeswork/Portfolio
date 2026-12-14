import React from 'react';
import { GraduationCap, Quote, Users } from 'lucide-react';
import {
  activitiesData,
  educationData,
  personalQuote,
  workProcess,
} from '../data/portfolioData';

export default function MidSection() {
  return (
    <section id="experience" className="py-20 sm:py-24 relative border-b border-white/5 bg-[#0a0a0c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
          {/* LEFT COLUMN: EDUCATION & THINKBOT SOCIETY ACTIVITIES */}
          <div className="lg:col-span-4 space-y-8">
            {/* Education */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-widest uppercase text-crimson-400 mb-2">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>ACADEMICS</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-white tracking-tight mb-5">
                EDUCATION
              </h2>

              <div className="space-y-4">
                {educationData.map((edu, idx) => (
                  <div key={idx} className="p-5 rounded-xl editorial-card">
                    <div className="text-[11px] font-mono text-crimson-400 font-semibold mb-1">
                      {edu.period}
                    </div>
                    <h3 className="text-sm font-bold text-white tracking-wide uppercase">
                      {edu.degree}
                    </h3>
                    <div className="text-xs text-zinc-300 mt-1 font-mono">
                      {edu.institution}
                    </div>
                    <p className="text-xs text-zinc-400 mt-2.5 leading-relaxed">
                      {edu.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Activities & Leadership */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-widest uppercase text-crimson-400 mb-2">
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>ACTIVITIES &amp; MENTORING</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-white tracking-tight mb-5">
                EXPERIENCE
              </h2>

              <div className="space-y-4">
                {activitiesData.map((act, idx) => (
                  <div key={idx} className="p-5 rounded-xl editorial-card">
                    <div className="text-[11px] font-mono text-crimson-400 font-semibold mb-1">
                      {act.period}
                    </div>
                    <h3 className="text-sm font-bold text-white tracking-wide uppercase">
                      {act.role}
                    </h3>
                    <div className="text-xs text-zinc-300 mt-0.5 font-mono mb-3">
                      {act.organization}
                    </div>
                    <ul className="space-y-2 text-xs text-zinc-400 leading-relaxed">
                      {act.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2">
                          <span className="text-crimson-500 font-mono mt-0.5" aria-hidden="true">
                            •
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* MIDDLE COLUMN: ENGINEERING WORK PROCESS (01 to 05) */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-widest uppercase text-crimson-400 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-crimson-500" aria-hidden="true" />
              <span>ENGINEERING WORKFLOW</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-white tracking-tight mb-6">
              WORK PROCESS
            </h2>

            <ol className="relative pl-6 space-y-5">
              <div
                aria-hidden="true"
                className="absolute left-2.5 top-3 bottom-4 w-0.5 bg-gradient-to-b from-crimson-600 via-crimson-900 to-zinc-800"
              />

              {workProcess.map((step) => (
                <li key={step.step} className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -left-6 top-1.5 w-5 h-5 rounded-full bg-[#111114] border-2 border-crimson-600 flex items-center justify-center"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>

                  <div className="p-4 rounded-xl editorial-card">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-display text-lg text-crimson-500">{step.step}</span>
                      <h3 className="font-display text-xl text-white tracking-tight">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* RIGHT COLUMN: RICH CRIMSON QUOTE CALLOUT */}
          <div className="lg:col-span-4">
            <div className="relative rounded-2xl bg-gradient-to-br from-crimson-900 via-crimson-950 to-[#1a0507] border border-crimson-700/50 p-8 sm:p-9 shadow-2xl overflow-hidden flex flex-col justify-between min-h-[440px]">
              <div
                aria-hidden="true"
                className="absolute -right-4 -bottom-8 select-none pointer-events-none text-crimson-600/10"
              >
                <Quote className="w-48 h-48" />
              </div>

              <div>
                <div className="w-12 h-12 rounded-xl bg-crimson-800/40 border border-crimson-600/40 flex items-center justify-center text-crimson-200 mb-6">
                  <Quote className="w-6 h-6" aria-hidden="true" />
                </div>

                <div className="text-[11px] font-mono tracking-widest uppercase text-crimson-200 font-bold mb-3">
                  ENGINEERING PHILOSOPHY
                </div>

                <blockquote className="text-base sm:text-lg text-white font-medium leading-relaxed mb-8">
                  “{personalQuote.quote}”
                </blockquote>
              </div>

              <div className="pt-6 border-t border-crimson-700/40 relative z-10">
                <div className="font-script text-4xl sm:text-5xl text-white tracking-wide mb-2 -rotate-2">
                  {personalQuote.signature}
                </div>
                <div className="text-[11px] font-mono tracking-widest uppercase text-crimson-200/90 font-semibold">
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
