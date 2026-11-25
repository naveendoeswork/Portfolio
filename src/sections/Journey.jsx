import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { journeyTimeline } from '../data/portfolioData';
import { GitCommit, Milestone, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Journey() {
  return (
    <section id="journey" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          tag="Evolution & Milestones"
          title="Learning in Public"
          description="Documenting the honest progression of an engineering student building skills step by step."
        />

        <div className="relative">
          {/* Vertical Timeline Guide Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-500 via-teal-500/40 to-slate-800 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-8 sm:space-y-12">
            {journeyTimeline.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`relative flex flex-col sm:flex-row items-center gap-6 ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Content Card */}
                  <div className="w-full sm:w-[calc(50%-2rem)] text-left">
                    <div className="glass-panel rounded-2xl border border-white/5 p-6 bg-[#0a0e16]/85 hover:border-cyan-500/30 transition-all duration-300">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20">
                          STAGE {item.phase}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">
                          {item.period}
                        </span>
                      </div>

                      <div className="text-xs font-mono uppercase text-slate-400 mb-1">
                        {item.stage}
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-white tracking-tight mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                        {item.desc}
                      </p>

                      <div className="pt-3 border-t border-white/5 space-y-1">
                        {item.highlights.map((highlight, hIdx) => (
                          <div key={hIdx} className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Center Node / Dot */}
                  <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#080b10] border-2 border-cyan-400 items-center justify-center shadow-lg shadow-cyan-500/20 z-10">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                  </div>

                  {/* Opposite Spacer on larger screens */}
                  <div className="hidden sm:block sm:w-[calc(50%-2rem)]" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Currently pushing commits, refining algorithms, and exploring new hardware iterations.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
