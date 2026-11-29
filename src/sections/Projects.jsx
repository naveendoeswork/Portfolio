import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, TrendingUp, Bot, Eye, Sliders, Crosshair, X, ExternalLink } from 'lucide-react';
import { Github } from '../components/Icons';
import { selectedProjects } from '../data/portfolioData';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-24 relative border-t border-white/5 bg-[#0a0a0c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14 text-left">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-widest uppercase text-crimson-400 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-crimson-500"></span>
              PORTFOLIO SHOWCASE
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-none">
              SELECTED PROJECTS
            </h2>
          </div>

          <a
            href="https://github.com/Naveen7075678?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-zinc-400 hover:text-crimson-400 transition-colors"
          >
            <span>View All Repositories on GitHub</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 3-Column Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {selectedProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer text-left flex flex-col justify-between"
            >
              {/* Card Media Preview Container */}
              <div className="w-full aspect-[16/10] rounded-xl overflow-hidden editorial-card relative p-5 flex flex-col justify-between mb-4 group-hover:border-crimson-600/50 transition-all">
                {/* Top Badge & Status */}
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-[#1c1c24] border border-white/10 text-[10px] font-mono tracking-wider uppercase text-zinc-300">
                    {project.badge}
                  </span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                    project.status === 'Completed'
                      ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/20'
                      : 'bg-amber-950/40 text-amber-400 border-amber-500/20'
                  }`}>
                    {project.status}
                  </span>
                </div>

                {/* Technical Abstract Graphic based on project type */}
                <div className="my-auto py-4 flex items-center justify-center">
                  {project.visualType === 'chart' && (
                    <div className="w-full space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                        <span>TRADE LOG: NIFTY/EQUITY</span>
                        <span className="text-emerald-400 font-semibold">+2.8R PROFIT</span>
                      </div>
                      <div className="h-14 flex items-end gap-1.5 pt-2">
                        <div className="w-1/6 h-5 bg-crimson-600/40 rounded-sm" />
                        <div className="w-1/6 h-9 bg-emerald-500/60 rounded-sm" />
                        <div className="w-1/6 h-6 bg-crimson-600/40 rounded-sm" />
                        <div className="w-1/6 h-12 bg-emerald-500/80 rounded-sm" />
                        <div className="w-1/6 h-7 bg-crimson-600/40 rounded-sm" />
                        <div className="w-1/6 h-14 bg-emerald-400 rounded-sm shadow-lg shadow-emerald-500/20" />
                      </div>
                    </div>
                  )}

                  {project.visualType === 'robot' && (
                    <div className="w-full p-3 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-crimson-950/40 border border-crimson-600/30 flex items-center justify-center text-crimson-400">
                          <Bot className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs font-mono font-bold text-white">ESP32 ROVER CHASSIS</div>
                          <div className="text-[10px] font-mono text-zinc-400">Ultrasonic + L298N Telemetry</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-crimson-400 bg-crimson-950/40 px-2 py-0.5 rounded border border-crimson-600/20">WIFI READY</span>
                    </div>
                  )}

                  {project.visualType === 'vision' && (
                    <div className="w-full p-3 rounded-lg bg-black/40 border border-white/5 space-y-2">
                      <div className="flex justify-between text-[10px] font-mono text-zinc-400">
                        <span>HSV FILTER: [H: 35-85]</span>
                        <span className="text-emerald-400">30+ FPS</span>
                      </div>
                      <div className="h-9 border border-dashed border-crimson-500/40 rounded flex items-center justify-center bg-crimson-950/10 text-xs font-mono text-crimson-300">
                        TARGET CENTROID: (324, 241)
                      </div>
                    </div>
                  )}

                  {project.visualType === 'brightness' && (
                    <div className="w-full space-y-2">
                      <div className="flex justify-between text-xs font-mono text-zinc-400">
                        <span>TOUCHLESS BRIGHTNESS</span>
                        <span className="text-white font-bold">78%</span>
                      </div>
                      <div className="w-full bg-zinc-800 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-crimson-600 to-amber-500 h-full w-[78%]" />
                      </div>
                    </div>
                  )}

                  {project.visualType === 'aruco' && (
                    <div className="w-full p-2.5 rounded-lg bg-black/40 border border-white/5 flex items-center justify-around">
                      <div className="w-12 h-12 bg-white text-black font-mono font-bold text-xs flex items-center justify-center border-2 border-black">
                        #24
                      </div>
                      <div className="text-[11px] font-mono text-left space-y-0.5 text-zinc-300">
                        <div>DICT_4X4_50</div>
                        <div className="text-crimson-400">rvec: [0.12, -0.45]</div>
                        <div className="text-zinc-500">tvec: [0.03, 0.42]</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Card Hover Prompt */}
                <div className="text-[11px] font-mono text-zinc-500 group-hover:text-crimson-400 transition-colors flex items-center justify-between">
                  <span>CLICK TO VIEW DETAILS</span>
                  <span>SPEC // 0{project.index}</span>
                </div>
              </div>

              {/* Information Row Below Card: Index, Title, Subtitle & Arrow */}
              <div className="pt-2 flex items-start justify-between gap-2 border-t border-white/5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-xl text-crimson-500">
                      {project.index}
                    </span>
                    <h3 className="font-display text-2xl text-white tracking-tight group-hover:text-crimson-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <div className="text-xs font-semibold tracking-wider uppercase text-zinc-400">
                    {project.category}
                  </div>
                </div>

                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 group-hover:border-crimson-500 group-hover:text-crimson-400 transition-all shrink-0 mt-1">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
          <div 
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#111114] p-6 sm:p-8 text-left shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-lg bg-[#1a1a20] border border-white/10 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-2 mb-2">
              <span className="font-display text-xl text-crimson-500">{selectedProject.index}</span>
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">{selectedProject.category}</span>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl text-white tracking-tight mb-4">
              {selectedProject.title}
            </h3>

            {/* Description */}
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-crimson-400 mb-2">Project Overview</h4>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {selectedProject.fullDesc || selectedProject.shortDesc}
              </p>
            </div>

            {/* Highlights */}
            {selectedProject.highlights && (
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-crimson-400 mb-3">Key Highlights</h4>
                <div className="space-y-2 bg-[#0c0c0f] border border-white/5 rounded-xl p-4">
                  {selectedProject.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                      <span className="text-crimson-500 font-mono mt-0.5">•</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Tags */}
            <div className="mb-8">
              <h4 className="text-xs font-bold uppercase tracking-wider text-crimson-400 mb-2.5">Technologies</h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tech.map((t, idx) => (
                  <span key={idx} className="px-2.5 py-1 text-xs font-mono rounded bg-[#18181f] border border-white/10 text-zinc-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold tracking-wider uppercase bg-crimson-600 hover:bg-crimson-500 text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase bg-[#18181f] hover:bg-[#20202a] text-zinc-300 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
