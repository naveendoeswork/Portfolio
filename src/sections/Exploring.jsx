import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { corePillars } from '../data/portfolioData';
import { Bot, Eye, Cpu, TrendingUp, ArrowUpRight } from 'lucide-react';

const iconMap = {
  Bot: Bot,
  Eye: Eye,
  Cpu: Cpu,
  TrendingUp: TrendingUp,
};

export default function Exploring() {
  return (
    <section id="exploring" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Active Domains"
          title="Currently Exploring"
          description="The core areas driving my curiosity, hands-on experiments, and continuous learning."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {corePillars.map((pillar) => {
            const IconComponent = iconMap[pillar.icon] || Cpu;
            return (
              <div
                key={pillar.id}
                className={`group relative glass-panel rounded-2xl border ${pillar.border} ${pillar.glow} p-6 sm:p-8 text-left transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br ${pillar.color}`}
              >
                {/* Header with Tag & Icon */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-[11px] font-mono tracking-wider uppercase text-cyan-400 font-medium">
                      {pillar.tag}
                    </span>
                    <h3 className="text-2xl font-bold text-white tracking-tight mt-1">
                      {pillar.title}
                    </h3>
                    <div className="text-xs font-mono text-slate-400">
                      {pillar.subtitle}
                    </div>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-6 h-6" />
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  {pillar.desc}
                </p>

                {/* Micro tech pills */}
                <div className="pt-4 border-t border-white/5">
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Key Topics & Stack
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {pillar.techList.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-xs font-mono bg-black/40 border border-white/10 text-slate-300 group-hover:border-cyan-500/30 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
