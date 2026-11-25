import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { aboutData, personalInfo } from '../data/portfolioData';
import { Terminal, Cpu, Lightbulb, Compass, Code2, Sparkles, TrendingUp, Layers } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Identity & Philosophy"
          title="About Me"
          description="A college student learning by breaking things down and implementing real systems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Story & Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel rounded-2xl border border-white/10 p-6 sm:p-8 space-y-5 bg-[#0b0f17]/90 text-left">
              <div className="flex items-center gap-2 pb-3 border-b border-white/5 text-xs font-mono text-cyan-400">
                <Terminal className="w-4 h-4" />
                <span>DEV_LOG: NAVEEN_PROFILE.MD</span>
              </div>

              {aboutData.narrative.map((paragraph, index) => (
                <p key={index} className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-white/5 flex flex-wrap gap-4 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span>College Undergraduate</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Hardware & Software Builder</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>Market Analytics Enthusiast</span>
                </div>
              </div>
            </div>

            {/* Core Stats / Honest Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {aboutData.stats.map((item, idx) => (
                <div
                  key={idx}
                  className="glass-panel rounded-xl border border-white/5 p-4 text-left bg-[#090d15]/80"
                >
                  <div className="text-[11px] font-mono uppercase text-slate-400 mb-1">{item.label}</div>
                  <div className="text-sm font-semibold text-white tracking-tight">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Guiding Principles */}
          <div className="lg:col-span-5 space-y-4">
            <div className="text-left mb-2">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                Core Mindset
              </span>
              <h3 className="text-lg font-bold text-white tracking-tight">
                How I Approach Engineering
              </h3>
            </div>

            <div className="space-y-3.5">
              {aboutData.principles.map((principle, idx) => (
                <div
                  key={idx}
                  className="glass-panel rounded-xl border border-white/5 p-5 text-left bg-[#0c1018]/90 hover:border-cyan-500/30 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono flex items-center justify-center font-bold">
                      0{idx + 1}
                    </span>
                    <h4 className="text-sm font-semibold text-white">{principle.title}</h4>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed pl-8">
                    {principle.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Terminal Quote */}
            <div className="rounded-xl border border-white/5 bg-black/40 p-4 text-left font-mono text-xs text-slate-400">
              <span className="text-cyan-400 font-bold">$ </span>
              <span>"Don't just run the code. Understand every frame, interrupt, and memory address."</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
