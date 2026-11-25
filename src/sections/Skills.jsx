import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { skillsData } from '../data/portfolioData';
import { Code2, Cpu, Eye, Brain, TrendingUp, Terminal, CheckCircle2, Clock } from 'lucide-react';

const iconMap = {
  Code2: Code2,
  Cpu: Cpu,
  Eye: Eye,
  Brain: Brain,
  TrendingUp: TrendingUp,
  Terminal: Terminal
};

export default function Skills() {
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'working' | 'learning'

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Technical Competencies"
          title="Skills & Tooling"
          description="Categorized inventory of technologies I build with versus those I am actively studying."
        />

        {/* Filter Controls & Status Legend */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-white/5">
          {/* Status Filter Tabs */}
          <div className="flex items-center gap-2 p-1 rounded-xl bg-black/40 border border-white/10 text-xs font-mono">
            <button
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                filterMode === 'all'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All Skills
            </button>
            <button
              onClick={() => setFilterMode('working')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
                filterMode === 'working'
                  ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Working With
            </button>
            <button
              onClick={() => setFilterMode('learning')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
                filterMode === 'learning'
                  ? 'bg-amber-950/60 text-amber-300 border border-amber-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              Currently Learning
            </button>
          </div>

          {/* Legend Description */}
          <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Working With (Hands-On)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              Currently Learning
            </span>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.categories.map((category) => {
            const IconComponent = iconMap[category.icon] || Code2;
            
            // Filter skills based on selected tab
            const visibleSkills = category.skills.filter((skill) => {
              if (filterMode === 'working') return skill.status === 'Working With';
              if (filterMode === 'learning') return skill.status === 'Currently Learning';
              return true;
            });

            if (visibleSkills.length === 0) return null;

            return (
              <div
                key={category.id}
                className="glass-panel rounded-2xl border border-white/5 p-6 text-left bg-[#0c1017]/80 hover:border-cyan-500/20 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white tracking-tight">
                        {category.name}
                      </h3>
                      <p className="text-[11px] text-slate-400 font-mono">
                        {visibleSkills.length} item{visibleSkills.length > 1 ? 's' : ''} listed
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                    {category.description}
                  </p>

                  {/* Skills List */}
                  <div className="space-y-2.5">
                    {visibleSkills.map((skill, sIdx) => {
                      const isWorkingWith = skill.status === 'Working With';
                      return (
                        <div
                          key={sIdx}
                          className="p-2.5 rounded-xl bg-black/30 border border-white/5 hover:border-white/10 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-xs font-semibold text-slate-200">
                              {skill.name}
                            </span>
                            <span
                              className={`text-[10px] font-mono font-medium px-2 py-0.5 rounded-full border ${
                                isWorkingWith
                                  ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                                  : 'bg-amber-950/40 border-amber-500/30 text-amber-300'
                              }`}
                            >
                              {skill.status}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 font-mono">
                            {skill.note}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 text-[10px] font-mono text-slate-400 flex items-center justify-between">
                  <span>Stack Tier</span>
                  <span className="text-cyan-400 font-semibold">{category.id.toUpperCase()}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
