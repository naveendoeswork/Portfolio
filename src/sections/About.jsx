import React from 'react';
import { Cpu, Compass, UserCheck } from 'lucide-react';
import { aboutData, personalInfo } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 relative border-b border-white/5 bg-[#0a0a0c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left">
          {/* Left Column: Engineering Focus */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-widest uppercase text-crimson-400 mb-2">
                <Cpu className="w-4 h-4" aria-hidden="true" />
                <span>{aboutData.eyebrow}</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-none">
                {aboutData.title}
              </h2>
            </div>

            <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
              {aboutData.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Domain Interests Pills */}
            <div className="pt-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                <Compass className="w-3.5 h-3.5 text-crimson-400" aria-hidden="true" />
                <span>Primary Engineering Interests</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {aboutData.interests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#111114] border border-white/10 text-zinc-200"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Recruiter Quick Profile Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#111114] p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-crimson-950/50 border border-crimson-600/30 flex items-center justify-center text-crimson-400">
                    <UserCheck className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                      Candidate Snapshot
                    </h3>
                    <p className="text-[11px] font-mono text-zinc-400">
                      For Recruiters &amp; Research Labs
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-crimson-400 font-semibold">
                  {personalInfo.name.toUpperCase()}
                </span>
              </div>

              <dl className="space-y-3 text-xs">
                {aboutData.quickFacts.map((fact, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 pb-3 border-b border-white/5 last:border-none last:pb-0"
                  >
                    <dt className="font-mono tracking-wider uppercase text-zinc-400">
                      {fact.label}
                    </dt>
                    <dd className="font-semibold text-zinc-100 sm:text-right">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
