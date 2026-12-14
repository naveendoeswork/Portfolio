import React from 'react';
import { Code2 } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 relative border-b border-white/5 bg-[#0a0a0c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-widest uppercase text-crimson-400 mb-2">
            <Code2 className="w-4 h-4" aria-hidden="true" />
            <span>TECHNICAL TOOLKIT</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-none">
            SKILLS &amp; STACK
          </h2>
          <p className="text-sm text-zinc-400 mt-3 max-w-2xl">
            Categorized tools and technologies I use across computer vision, embedded robotics, and software development—presented honestly without inflated proficiency percentages.
          </p>
        </div>

        {/* 6-Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.id}
              className="editorial-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xs font-mono font-bold tracking-widest uppercase text-crimson-400 pb-3 mb-4 border-b border-white/10">
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill, idx) => (
                    <div
                      key={idx}
                      className="px-3 py-2 rounded-lg bg-[#0b0b0e] border border-white/10 hover:border-crimson-500/40 transition-colors"
                    >
                      <div className="text-xs font-semibold text-white">{skill.name}</div>
                      <div className="text-[10px] font-mono text-zinc-400 mt-0.5">
                        {skill.note}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
