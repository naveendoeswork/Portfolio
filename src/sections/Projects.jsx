import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import ProjectModal from '../components/ProjectModal';
import { projectsData } from '../data/portfolioData';
import { Github } from '../components/Icons';
import { 
  Bot, Eye, Sliders, Layers, Crosshair, Radio, 
  ExternalLink, ArrowRight, CheckCircle2, Clock, Sparkles 
} from 'lucide-react';

const iconMap = {
  Bot: Bot,
  Eye: Eye,
  Sliders: Sliders,
  Layers: Layers,
  Crosshair: Crosshair,
  Radio: Radio
};

export default function Projects() {
  const [filter, setFilter] = useState('all'); // 'all' | 'completed' | 'in_progress'
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = projectsData.filter((item) => {
    if (filter === 'completed') return item.status === 'completed';
    if (filter === 'in_progress') return item.status === 'in_progress';
    return true;
  });

  const completedCount = projectsData.filter(p => p.status === 'completed').length;
  const inProgressCount = projectsData.filter(p => p.status === 'in_progress').length;

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Engineering Portfolio"
          title="Featured Projects"
          description="Practical systems built with microcontrollers, real-time computer vision, and core algorithms."
        />

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
              filter === 'all'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
                : 'glass-panel border border-white/5 text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            All Projects ({projectsData.length})
          </button>
          
          <button
            onClick={() => setFilter('completed')}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-medium flex items-center gap-1.5 transition-all ${
              filter === 'completed'
                ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/40 shadow-sm shadow-emerald-500/20'
                : 'glass-panel border border-white/5 text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            Completed Projects ({completedCount})
          </button>

          <button
            onClick={() => setFilter('in_progress')}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-medium flex items-center gap-1.5 transition-all ${
              filter === 'in_progress'
                ? 'bg-amber-950/60 text-amber-300 border border-amber-500/40 shadow-sm shadow-amber-500/20'
                : 'glass-panel border border-white/5 text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Currently Working On ({inProgressCount})
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {filteredProjects.map((project) => {
            const IconComponent = iconMap[project.icon] || Layers;
            const isCompleted = project.status === 'completed';

            return (
              <div
                key={project.id}
                className={`group relative glass-panel rounded-2xl border transition-all duration-300 flex flex-col justify-between text-left overflow-hidden ${
                  project.featured 
                    ? 'border-cyan-500/20 bg-gradient-to-b from-[#0e1422] to-[#0a0e16] hover:border-cyan-500/50 shadow-lg shadow-black/50' 
                    : 'border-white/5 bg-[#0a0e16]/80 hover:border-white/20'
                }`}
              >
                {/* Top Banner Ribbon if Featured */}
                {project.featured && (
                  <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-400 to-blue-500 opacity-80" />
                )}

                <div className="p-6 sm:p-7">
                  {/* Category, Status Badge & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium border ${
                        isCompleted
                          ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                          : 'bg-amber-950/40 border-amber-500/30 text-amber-300'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        isCompleted ? 'bg-emerald-400' : 'bg-amber-400 animate-ping'
                      }`} />
                      {isCompleted ? 'Completed' : 'Working On'}
                    </span>

                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold text-white tracking-tight mb-1.5 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <div className="text-xs font-mono text-cyan-400/80 mb-3">
                    {project.subtitle}
                  </div>

                  {/* Short Description */}
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {project.shortDesc}
                  </p>

                  {/* Key Highlights / Concepts List */}
                  <div className="mb-6 space-y-1.5 bg-black/30 border border-white/5 rounded-xl p-3.5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                      Key Implementation Details:
                    </div>
                    {project.conceptsDemonstrated.slice(0, 3).map((concept, cIdx) => (
                      <div key={cIdx} className="text-xs text-slate-300 flex items-start gap-2">
                        <span className="text-cyan-400 font-mono">•</span>
                        <span className="line-clamp-1">{concept}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/5 border border-white/10 text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="p-6 pt-0 sm:p-7 sm:pt-0">
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 group-hover:translate-x-0.5 transition-all"
                    >
                      <span>Deep Dive & Specs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} on GitHub`}
                          className="p-2 rounded-lg bg-white/5 hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-300 border border-white/10 hover:border-cyan-500/30 transition-colors"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal View for detailed breakdown */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
}
